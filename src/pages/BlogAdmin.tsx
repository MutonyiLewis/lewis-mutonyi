import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff,
  FiLogOut, FiSave, FiX, FiUpload, FiCheck,
  FiSearch, FiAlertCircle,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { loadPosts, createPost, updatePost, deletePost, uploadCoverImage } from '../utils/blogStorage';
import type { BlogPost } from '../types/blog';
import { ALL_CATEGORIES, categoryColor } from '../utils/blogHelpers';
import RichEditor from '../components/ui/RichEditor';
import { supabase } from '../lib/supabaseClient';

// // ─── Simple local auth (change this password) ────────────────────────────────
// const ADMIN_PASSWORD = 'lewis2025';

// ─── Helpers ─────────────────────────────────────────────────────────────────
// function fileToBase64(file: File): Promise<string> {
//   return new Promise((res, rej) => {
//     const reader = new FileReader();
//     reader.onload = () => res(reader.result as string);
//     reader.onerror = rej;
//     reader.readAsDataURL(file);
//   });
// }

// ─── Login screen ─────────────────────────────────────────────────────────────
interface LoginScreenProps {
  onAuth: (email: string, password: string) => Promise<void>;
}

function LoginScreen({ onAuth }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const attempt = async () => {
    if (!email.trim() || !pw) {
      setErr('Please enter email and password.');
      return;
    }

    setSubmitting(true);
    setErr('');

    try{
      await onAuth(email.trim(), pw);
    } catch (error) {
      setErr(
        error instanceof Error
          ? error.message
          : 'Unable to authenticate. Please check your credentials and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-dark">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-base border-brand-500/20 p-8 w-full max-w-sm"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-display font-bold">
            L
          </div>
          <div>
            <p className="font-display font-bold text-white">Blog Admin</p>
            <p className="text-xs text-gray-500">Lewis Mutonyi</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 font-mono">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && attempt()}
              placeholder="Your admin email"
              autoComplete="email"
              className="w-full px-4 py-3 bg-surface-dark-3 border border-white/[0.08] rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1.5 font-mono">
              Password
            </label>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && attempt()}
              placeholder="Enter admin password"
              autoComplete="current-password"
              className="w-full px-4 py-3 bg-surface-dark-3 border border-white/[0.08] rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50"
            />
          </div>

          {err && (
            <p className="text-red-400 text-xs flex items-center gap-1">
              <FiAlertCircle size={11} />
              {err}
            </p>
          )}

          <button
            onClick={attempt}
            disabled={submitting}
            className="btn-primary w-full justify-center disabled:opacity-50"
          >
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Post form (create / edit) ────────────────────────────────────────────────
interface PostFormProps {
  initial?: BlogPost;
  onSave: (post: BlogPost) => void;
  onCancel: () => void;
}

function PostForm({ initial, onSave, onCancel }: PostFormProps) {
  const [form, setForm] = useState<Omit<BlogPost, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'readTime'>>({
    title: initial?.title ?? '',
    excerpt: initial?.excerpt ?? '',
    content: initial?.content ?? '',
    category: initial?.category ?? 'Technology',
    tags: initial?.tags ?? [],
    coverImage: initial?.coverImage,
    published: initial?.published ?? false,
  });
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [savedOk, setSavedOk] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const coverRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof typeof form>(k: K, v: typeof form[K]) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !form.tags.includes(t)) set('tags', [...form.tags, t]);
    setTagInput('');
  };

  const removeTag = (t: string) => set('tags', form.tags.filter((x) => x !== t));

  const uploadCover = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);
    setUploadError('');

    try {
      const publicUrl = await uploadCoverImage(file);
      set('coverImage', publicUrl);
    } catch (error) {
      setUploadError(
        error instanceof Error
          ? error.message
          : 'Failed to upload image.'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.content.trim()) return;
    setSaving(true);
    try {
      let saved: BlogPost;
      if (initial) {
        saved = (await updatePost(initial.id, form))!;
      } else {
        saved = await createPost(form);
      }
      setSavedOk(true);
      setTimeout(() => { setSavedOk(false); onSave(saved); }, 800);
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full px-4 py-3 bg-surface-dark-3 border border-white/[0.08] rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50 transition-colors';

  return (
    <div className="fixed inset-0 z-50 bg-surface-dark/95 backdrop-blur-md overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-xl text-white">
            {initial ? 'Edit Post' : 'New Post'}
          </h2>
          <div className="flex gap-2">
            <button onClick={onCancel} className="btn-secondary text-xs py-2 px-3">
              <FiX size={13} /> Discard
            </button>
            <button onClick={handleSave} disabled={saving || !form.title || !form.content}
              className="btn-primary text-xs py-2 px-4 disabled:opacity-50">
              {savedOk ? <><FiCheck size={13} /> Saved!</> : saving ? 'Saving…' : <><FiSave size={13} /> Save</>}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-mono">Title *</label>
              <input type="text" value={form.title} onChange={(e) => set('title', e.target.value)}
                placeholder="Post title..." className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-mono">Excerpt *</label>
              <textarea rows={2} value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)}
                placeholder="Short description shown in listing..." className={`${inputCls} resize-none`} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-mono">Content *</label>
              <RichEditor value={form.content} onChange={(v) => set('content', v)}
                placeholder="Start writing your post..." minHeight={360} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Publish toggle */}
            <div className="card-base p-4">
              <p className="text-xs font-mono text-gray-400 mb-3">Status</p>
              <button
                onClick={() => set('published', !form.published)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  form.published
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : 'bg-white/5 text-gray-400 border border-white/10'
                }`}
              >
                <span>{form.published ? 'Published' : 'Draft'}</span>
                {form.published ? <FiEye size={14} /> : <FiEyeOff size={14} />}
              </button>
            </div>

            {/* Category */}
            <div className="card-base p-4">
              <label className="block text-xs font-mono text-gray-400 mb-3">Category</label>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {ALL_CATEGORIES.map((cat) => {
                  const { bg, text } = categoryColor(cat);
                  return (
                    <button key={cat} onClick={() => set('category', cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium text-left transition-all ${
                        form.category === cat ? `${bg} ${text}` : 'text-gray-500 hover:text-gray-300'
                      }`}>
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tags */}
            <div className="card-base p-4">
              <label className="block text-xs font-mono text-gray-400 mb-3">Tags</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); } }}
                  placeholder="Add tag..."
                  className="flex-1 px-3 py-1.5 bg-surface-dark-3 border border-white/[0.08] rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50"
                />
                <button onClick={addTag} className="px-3 py-1.5 bg-brand-500/10 text-brand-400 rounded-lg text-xs hover:bg-brand-500/20 transition-colors">
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {form.tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-500/10 text-brand-400 rounded-md text-xs border border-brand-500/20">
                    {t}
                    <button onClick={() => removeTag(t)} className="hover:text-red-400 transition-colors">
                      <FiX size={10} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Cover image */}
            <div className="card-base p-4">
              <label className="block text-xs font-mono text-gray-400 mb-3">
                Cover Image
              </label>

              {form.coverImage && (
                <div className="relative group rounded-xl overflow-hidden mb-3">
                  <img
                    src={form.coverImage}
                    alt="Cover preview"
                    className="w-full h-28 object-cover rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={() => set('coverImage', undefined)}
                    disabled={uploading}
                    className="absolute top-2 right-2 p-1 bg-red-500/80 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => coverRef.current?.click()}
                disabled={uploading}
                className="w-full h-20 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-500 hover:border-brand-500/30 hover:text-brand-400 transition-all disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
                    <span className="text-xs">Uploading...</span>
                  </>
                ) : (
                  <>
                    <FiUpload size={18} />
                    <span className="text-xs">
                      {form.coverImage ? 'Change image' : 'Upload image'}
                    </span>
                  </>
                )}
              </button>

              <input
                ref={coverRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={uploadCover}
                disabled={uploading}
                className="hidden"
              />

              <p className="text-[10px] text-gray-500 mt-2">
                JPEG, PNG, WebP or GIF · Maximum 5 MB
              </p>

              {uploadError && (
                <p className="text-xs text-red-400 mt-2">
                  {uploadError}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main admin panel ─────────────────────────────────────────────────────────
export default function BlogAdmin() {
  const [authed, setAuthed] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<BlogPost | null | 'new'>(null);
  const [search, setSearch] = useState('');
  const [delConfirm, setDelConfirm] = useState<string | null>(null);

  // Restore and monitor the Supabase authentication session.
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(!!session?.user);
      setAuthLoading(false);
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Session check failed:', error.message);
      }

      setAuthed(!!data.session?.user);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const load = async () => {
    setLoading(true);

    try {
      const data = await loadPosts();
      setPosts(data);
    } catch (error) {
      console.error('Failed to load admin posts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) {
      load();
    } else {
      setPosts([]);
      setLoading(false);
    }
  }, [authed]);

  // Authenticate using Supabase.
  const auth = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }
  };

  // Sign out from the actual Supabase session.
  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Sign out failed:', error.message);
    }
  };

  const onSave = (_post: BlogPost) => {
    setEditing(null);
    load();
  };

  const togglePublish = async (post: BlogPost) => {
    try {
      await updatePost(post.id, { published: !post.published });
      await load();
    } catch (error) {
      console.error('Failed to change publication status:', error);
    }
  };

  const confirmDelete = async (id: string) => {
    try {
      await deletePost(id);
      setDelConfirm(null);
      await load();
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-dark">
        <div className="w-6 h-6 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!authed) {
    return <LoginScreen onAuth={auth} />;
  }


  const filtered = posts.filter((p) =>
    !search || p.title.toLowerCase().includes(search.toLowerCase())
  );

  const published = posts.filter((p) => p.published).length;

  return (
    <div className="min-h-screen bg-surface-dark pt-16">
      {/* Editor overlay */}
      <AnimatePresence>
        {editing !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <PostForm
              initial={editing === 'new' ? undefined : editing}
              onSave={onSave}
              onCancel={() => setEditing(null)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm dialog */}
      <AnimatePresence>
        {delConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <div className="card-base border-red-500/20 p-6 max-w-sm w-full mx-4">
              <p className="font-semibold text-white mb-2">Delete this post?</p>
              <p className="text-sm text-gray-400 mb-5">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDelConfirm(null)} className="btn-secondary flex-1 justify-center text-xs py-2">Cancel</button>
                <button onClick={() => confirmDelete(delConfirm)}
                  className="flex-1 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-semibold hover:bg-red-500/20 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="section-container py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl text-white">Blog Admin</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              {posts.length} total · {published} published · {posts.length - published} drafts
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/blog" className="btn-secondary text-xs py-2 px-3">
              <FiEye size={13} /> View Blog
            </Link>
            <button onClick={() => setEditing('new')} className="btn-primary text-xs py-2 px-4">
              <FiPlus size={13} /> New Post
            </button>
            <button onClick={logout}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              title="Sign out">
              <FiLogOut size={16} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-sm">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts..."
            className="w-full pl-9 pr-4 py-2.5 bg-surface-dark-3 border border-white/[0.08] rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50 transition-colors"
          />
        </div>

        {/* Posts table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400">No posts yet.</p>
            <button onClick={() => setEditing('new')} className="btn-primary mt-4 text-sm">
              <FiPlus size={14} /> Write your first post
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((post) => {
              const { text } = categoryColor(post.category);
              const date = new Date(post.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
              return (
                <motion.div
                  key={post.id}
                  layout
                  className="card-base p-4 flex items-center gap-4 group"
                >
                  {/* Cover thumb */}
                  <div className="w-14 h-10 rounded-lg overflow-hidden bg-surface-dark-4 flex-shrink-0">
                    {post.coverImage ? (
                      <img src={post.coverImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full dot-pattern" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-xs font-medium ${text}`}>{post.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        post.published
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-white/5 text-gray-500'
                      }`}>
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <p className="font-medium text-sm text-white truncate">{post.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Updated {date} · {post.readTime} min read
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => togglePublish(post)}
                      title={post.published ? 'Unpublish' : 'Publish'}
                      className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                      {post.published ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                    </button>
                    <button
                      onClick={() => setEditing(post)}
                      className="p-2 rounded-lg text-gray-400 hover:text-brand-400 hover:bg-brand-500/10 transition-all">
                      <FiEdit2 size={14} />
                    </button>
                    <Link to={`/blog/${post.slug}`}
                      className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                      <FiEye size={14} />
                    </Link>
                    <button
                      onClick={() => setDelConfirm(post.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
