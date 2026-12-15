import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiRss } from 'react-icons/fi';
import { loadPublishedPosts } from '../utils/blogStorage';
import type { BlogPost, BlogCategory } from '../types/blog';
import { categoryColor } from '../utils/blogHelpers';
import BlogCard from '../components/ui/BlogCard';
import SectionHeader from '../components/ui/SectionHeader';
import ContactCTA from '../components/sections/ContactCTA';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'All'>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await loadPublishedPosts();
        setPosts(data);
      } catch (error) {
        console.error('Error loading posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const filtered = posts.filter((p) => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const q = search.toLowerCase();
    const matchesSearch = !q ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  const usedCategories = Array.from(new Set(posts.map((p) => p.category)));

  if (loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="section-padding">
        <div className="section-container">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <SectionHeader
              eyebrow="Writing"
              title="Thoughts, tutorials & "
              highlight="insights"
              description="Writing on technology, AI, security, entrepreneurship, and building things that matter."
            />
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-500 mt-2">
              <FiRss size={13} className="text-brand-400" />
              <span>{posts.length} post{posts.length !== 1 ? 's' : ''}</span>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <FiSearch size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts, topics, tags..."
              className="w-full pl-10 pr-4 py-3 bg-surface-dark-3 border border-white/[0.08] rounded-xl text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-500/50 transition-colors max-w-md"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${
                activeCategory === 'All'
                  ? 'bg-brand-500 text-white'
                  : 'bg-white/[0.04] text-gray-400 hover:text-white border border-white/[0.06]'
              }`}
            >
              All
            </button>
            {usedCategories.map((cat) => {
              const { bg, text } = categoryColor(cat);
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(isActive ? 'All' : cat)}
                  className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all border ${
                    isActive
                      ? `${bg} ${text} border-current/30`
                      : 'bg-white/[0.04] text-gray-400 hover:text-white border-white/[0.06]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-24">
              <div className="text-5xl mb-4">✍️</div>
              {posts.length === 0 ? (
                <>
                  <p className="text-white font-semibold mb-2">No posts yet</p>
                  <p className="text-gray-500 text-sm">
                    First posts are coming soon. Check back shortly.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-white font-semibold mb-2">No posts found</p>
                  <p className="text-gray-500 text-sm">Try a different search or category.</p>
                </>
              )}
            </div>
          )}

          {/* Posts grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + search}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {featured && (
                <div className="grid grid-cols-1 mb-6">
                  <BlogCard post={featured} index={0} featured />
                </div>
              )}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {rest.map((post, i) => (
                    <BlogCard key={post.id} post={post} index={i + 1} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
