import type { BlogPost, BlogStore } from '../types/blog';

const STORAGE_KEY = 'lewis-blog-posts';

// window.storage is injected by the Claude artifact runtime;
// fall back to localStorage when running locally / in Vite dev
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const store = () => (window as any).storage as {
  get: (k: string, shared?: boolean) => Promise<{ value: string } | null>;
  set: (k: string, v: string, shared?: boolean) => Promise<unknown>;
  delete: (k: string, shared?: boolean) => Promise<unknown>;
  list: (prefix?: string, shared?: boolean) => Promise<{ keys: string[] }>;
} | null;

async function raw_get(key: string): Promise<string | null> {
  try {
    const s = store();
    if (s) {
      const r = await s.get(key, true);
      return r ? r.value : null;
    }
    return localStorage.getItem(key);
  } catch {
    return localStorage.getItem(key);
  }
}

async function raw_set(key: string, value: string): Promise<void> {
  try {
    const s = store();
    if (s) { await s.set(key, value, true); return; }
    localStorage.setItem(key, value);
  } catch {
    localStorage.setItem(key, value);
  }
}

function estimateReadTime(content: string): number {
  const text = content.replace(/<[^>]+>/g, '');
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export async function loadPosts(): Promise<BlogPost[]> {
  try {
    const raw = await raw_get(STORAGE_KEY);
    if (!raw) return [];
    const store: BlogStore = JSON.parse(raw);
    return store.posts || [];
  } catch {
    return [];
  }
}

export async function savePosts(posts: BlogPost[]): Promise<void> {
  const storeObj: BlogStore = { posts, lastUpdated: new Date().toISOString() };
  await raw_set(STORAGE_KEY, JSON.stringify(storeObj));
}

export async function createPost(
  draft: Omit<BlogPost, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'readTime'>
): Promise<BlogPost> {
  const posts = await loadPosts();
  const now = new Date().toISOString();
  const post: BlogPost = {
    ...draft,
    id: `post-${Date.now()}`,
    slug: slugify(draft.title),
    readTime: estimateReadTime(draft.content),
    createdAt: now,
    updatedAt: now,
  };
  await savePosts([post, ...posts]);
  return post;
}

export async function updatePost(
  id: string,
  updates: Partial<Omit<BlogPost, 'id' | 'createdAt'>>
): Promise<BlogPost | null> {
  const posts = await loadPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated: BlogPost = {
    ...posts[idx],
    ...updates,
    slug: updates.title ? slugify(updates.title) : posts[idx].slug,
    readTime: updates.content ? estimateReadTime(updates.content) : posts[idx].readTime,
    updatedAt: new Date().toISOString(),
  };
  posts[idx] = updated;
  await savePosts(posts);
  return updated;
}

export async function deletePost(id: string): Promise<void> {
  const posts = await loadPosts();
  await savePosts(posts.filter((p) => p.id !== id));
}

export { slugify, estimateReadTime };
