import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiClock, FiCalendar, FiShare2, FiCopy } from 'react-icons/fi';
import { loadPublishedPosts } from '../utils/blogStorage';
import type { BlogPost } from '../types/blog';
import { categoryColor } from '../utils/blogHelpers';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [related, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const posts = await loadPublishedPosts();

        const found = posts.find((p) => p.slug === slug);

        setPost(found ?? null);

        if (found) {
          const related = posts
            .filter(
              (p) =>
                p.category === found.category &&
                p.id !== found.id
            )
            .slice(0, 2);

          setRelatedPosts(related);
        }
      } catch (error) {
        console.error('Failed to load article:', error);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) return null;

  const { bg, text, border } = categoryColor(post.category);
  const date = new Date(post.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <div className="pt-16">
      <article className="section-padding">
        <div className="section-container max-w-3xl">
          {/* Back */}
          <Link to="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8 group">
            <FiArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            All posts
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className={`badge ${bg} ${text} border ${border}`}>{post.category}</span>
            </div>

            <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-5 leading-tight text-balance">
              {post.title}
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">{post.excerpt}</p>

            <div className="flex items-center justify-between py-4 border-y border-white/[0.07] mb-8">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center text-xs font-bold text-white">L</div>
                  Lewis Mutonyi
                </span>
                <span className="flex items-center gap-1"><FiCalendar size={12} />{date}</span>
                <span className="flex items-center gap-1"><FiClock size={12} />{post.readTime} min read</span>
              </div>
              <button onClick={copyLink}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
                {copied ? <FiCopy size={12} className="text-emerald-400" /> : <FiShare2 size={12} />}
                {copied ? 'Copied!' : 'Share'}
              </button>
            </div>
          </motion.div>

          {/* Cover image */}
          {post.coverImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-10 rounded-2xl overflow-hidden"
            >
              <img src={post.coverImage} alt={post.title}
                className="w-full object-cover max-h-96" />
            </motion.div>
          )}

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="prose-blog"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-white/[0.07]">
              <p className="text-xs text-gray-500 font-mono mb-3">Tags</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="skill-pill">{tag}</span>
                ))}
              </div>
            </div>
          )}

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/[0.07]">
              <p className="text-sm font-semibold text-white mb-4">More in {post.category}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((rel) => (
                  <Link key={rel.id} to={`/blog/${rel.slug}`}
                    className="card-base card-hover p-4">
                    <span className={`text-xs font-medium ${categoryColor(rel.category).text}`}>
                      {rel.category}
                    </span>
                    <p className="font-semibold text-sm text-white mt-1 line-clamp-2">{rel.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{rel.readTime} min read</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Prose styles */}
      <style>{`
        .prose-blog { color: #d1d5db; font-size: 1rem; line-height: 1.8; }
        .prose-blog h1 { font-size: 2rem; font-weight: 700; color: #fff; margin: 2rem 0 0.75rem; font-family: 'Syne', sans-serif; }
        .prose-blog h2 { font-size: 1.5rem; font-weight: 700; color: #fff; margin: 1.75rem 0 0.6rem; font-family: 'Syne', sans-serif; }
        .prose-blog h3 { font-size: 1.2rem; font-weight: 600; color: #e5e7eb; margin: 1.5rem 0 0.5rem; }
        .prose-blog p  { margin: 1rem 0; }
        .prose-blog a  { color: #1ec1ff; text-decoration: underline; }
        .prose-blog ul { margin: 0.75rem 0 0.75rem 1.5rem; list-style: disc; }
        .prose-blog ol { margin: 0.75rem 0 0.75rem 1.5rem; list-style: decimal; }
        .prose-blog li { margin: 0.3rem 0; }
        .prose-blog strong { color: #fff; font-weight: 600; }
        .prose-blog em { font-style: italic; color: #e5e7eb; }
        .prose-blog pre { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 1rem; font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; margin: 1.25rem 0; overflow-x: auto; white-space: pre-wrap; }
        .prose-blog blockquote { border-left: 3px solid #1ec1ff; padding-left: 1rem; margin: 1.25rem 0; color: rgba(255,255,255,0.55); font-style: italic; }
        .prose-blog img { max-width: 100%; border-radius: 10px; margin: 1.25rem 0; }
        .prose-blog hr { border: none; border-top: 1px solid rgba(255,255,255,0.07); margin: 2rem 0; }
      `}</style>
    </div>
  );
}
