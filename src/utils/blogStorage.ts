
import type { BlogPost, BlogCategory } from '../types/blog';
import { supabase } from '../lib/supabaseClient';

// Database record structure
interface PostRow {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  cover_image: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
  read_time: number;
}

// Convert Supabase database records to BlogPost
function mapPost(row: PostRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category as BlogCategory,
    tags: row.tags ?? [],
    coverImage: row.cover_image ?? undefined,
    published: row.published,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    readTime: row.read_time,
  };
}

export function estimateReadTime(content: string): number {
  const text = content.replace(/<[^>]+>/g, '');
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// Load all posts (admin use)
export async function loadPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to load posts:', error.message);
    throw error;
  }

  return (data ?? []).map((row) => mapPost(row as PostRow));
}

// Load published posts only (public use)
export async function loadPublishedPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Failed to load published posts:', error.message);
    throw error;
  }

  return (data ?? []).map((row) => mapPost(row as PostRow));
}

// Create a new post
export async function createPost(
  draft: Omit<
    BlogPost,
    'id' | 'slug' | 'createdAt' | 'updatedAt' | 'readTime'
  >
): Promise<BlogPost> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error('You must be logged in to create a post.');
  }

  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from('posts')
    .insert({
      author_id: user.id,
      title: draft.title,
      slug: slugify(draft.title),
      excerpt: draft.excerpt,
      content: draft.content,
      category: draft.category,
      tags: draft.tags,
      cover_image: draft.coverImage ?? null,
      published: draft.published,
      read_time: estimateReadTime(draft.content),
      created_at: now,
      updated_at: now,
    })
    .select()
    .single();

  if (error) {
    console.error('Failed to create post:', error.message);
    throw error;
  }

  return mapPost(data as PostRow);
}

// Update an existing post
export async function updatePost(
  id: string,
  updates: Partial<Omit<BlogPost, 'id' | 'createdAt'>>
): Promise<BlogPost> {
  const updateData: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (updates.title !== undefined) {
    updateData.title = updates.title;
    updateData.slug = slugify(updates.title);
  }

  if (updates.excerpt !== undefined) {
    updateData.excerpt = updates.excerpt;
  }

  if (updates.content !== undefined) {
    updateData.content = updates.content;
    updateData.read_time = estimateReadTime(updates.content);
  }

  if (updates.category !== undefined) {
    updateData.category = updates.category;
  }

  if (updates.tags !== undefined) {
    updateData.tags = updates.tags;
  }

  if (updates.coverImage !== undefined) {
    updateData.cover_image = updates.coverImage ?? null;
  }

  if (updates.published !== undefined) {
    updateData.published = updates.published;
  }

  const { data, error } = await supabase
    .from('posts')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Failed to update post:', error.message);
    throw error;
  }

  return mapPost(data as PostRow);
}

// Delete a post
export async function deletePost(id: string): Promise<void> {
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Failed to delete post:', error.message);
    throw error;
  }
}


export async function uploadCoverImage(file: File): Promise<string> {
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Only JPEG, PNG, WebP and GIF images are allowed.');
  }

  const maxSize = 5 * 1024 * 1024;

  if (file.size > maxSize) {
    throw new Error('Image must be 5 MB or smaller.');
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error('You must be logged in to upload images.');
  }

  const extensions: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };

  const filePath = `${user.id}/${crypto.randomUUID()}.${extensions[file.type]}`;

  const { error: uploadError } = await supabase.storage
    .from('BlogCovers')
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    console.error('Cover upload failed:', uploadError.message);
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage
    .from('BlogCovers')
    .getPublicUrl(filePath);

  return data.publicUrl;
}
