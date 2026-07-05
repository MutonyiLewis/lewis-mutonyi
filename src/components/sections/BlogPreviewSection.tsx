import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiArrowRight, FiClock, FiCalendar } from 'react-icons/fi';
import { loadPosts } from '../../utils/blogStorage';
import type { BlogPost } from '../../types/blog';
import { categoryColor } from '../../utils/blogHelpers';

export default function BlogPreviewSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  useEffect(() => {
    loadPosts().then((all) => {
      setPosts(all.filter((p) => p.published).slice(0, 3));
    });
  }, []);

  if (posts.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="section-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 inline-block" />
              Writing
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mt-2">
              Latest from the <span className="gradient-text">blog</span>
            </h2>
          </div>
          <Link to="/blog" className="btn-secondary text-xs hidden md:flex items-center gap-1.5 flex-shrink-0">
            All Posts <FiArrowRight size={13} />
          </Link>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post, i) => {
            const { bg, text } = categoryColor(post.category);
            const date = new Date(post.createdAt).toLocaleDateString('en-GB', {
              day: 'numeric', month: 'short', year: 'numeric',
            });
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-base overflow-hidden group hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="h-36 bg-surface-dark-4 overflow-hidden flex-shrink-0 relative">
                  {post.coverImage ? (
                    <img src={post.coverImage} alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="absolute inset-0 dot-pattern flex items-center justify-center">
                      <span className="text-3xl opacity-20">✍️</span>
                    </div>
                  )}
                  <div className="absolute top-2.5 left-2.5">
                    <span className={`badge ${bg} ${text} text-xs`}>{post.category}</span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="font-display font-bold text-base text-white mb-2 group-hover:text-brand-300 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs text-gray-500">
                    <span className="flex items-center gap-1"><FiCalendar size={10} />{date}</span>
                    <span className="flex items-center gap-1"><FiClock size={10} />{post.readTime}m read</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center mt-6 md:hidden">
          <Link to="/blog" className="btn-secondary">All Posts <FiArrowRight size={14} /></Link>
        </div>
      </div>
    </section>
  );
}
