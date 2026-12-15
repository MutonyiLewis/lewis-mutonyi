
import { useState, useEffect, useCallback } from 'react';
import type { BlogPost, BlogCategory } from '../types/blog';

import {
  loadPosts,
  createPost,
  updatePost,
  deletePost,
} from '../utils/blogStorage';

export function useBlog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await loadPosts();
      setPosts(data);
    } catch (err) {
      console.error('Failed to refresh blog:', err);
      setError('Unable to load blog posts. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const publishedPosts = posts.filter((p) => p.published);

  const postsByCategory = (cat: BlogCategory) =>
    publishedPosts.filter((p) => p.category === cat);

  const getPost = (idOrSlug: string) =>
    posts.find(
      (p) => p.id === idOrSlug || p.slug === idOrSlug
    ) ?? null;

  const create = async (
    draft: Parameters<typeof createPost>[0]
  ) => {
    const post = await createPost(draft);
    setPosts((prev) => [post, ...prev]);
    return post;
  };

  const update = async (
    id: string,
    updates: Parameters<typeof updatePost>[1]
  ) => {
    const updated = await updatePost(id, updates);
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? updated : p))
    );
    return updated;
  };

  const remove = async (id: string) => {
    await deletePost(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const allCategories: BlogCategory[] = [
    'Technology',
    'AI & Machine Learning',
    'Cybersecurity',
    'Entrepreneurship',
    'Career & Growth',
    'AgriTech',
    'Tutorials',
    'Thoughts',
  ];

  return {
    posts,
    publishedPosts,
    loading,
    error,
    allCategories,
    postsByCategory,
    getPost,
    create,
    update,
    remove,
    refresh,
  };
}
