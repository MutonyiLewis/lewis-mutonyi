import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiCalendar, FiArrowRight } from 'react-icons/fi';
import type { BlogPost } from '../../types/blog';
import { categoryColor } from '../../utils/blogHelpers';

interface BlogCardProps {
  post: BlogPost;
  index: number;
  featured?: boolean;
}

export default function BlogCard({ post, index, featured = false }: BlogCardProps) {
  const { bg, text } = categoryColor(post.category);
  const date = new Date(post.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="col-span-full card-base border-brand-500/20 overflow-hidden group hover:-translate-y-0.5 transition-all duration-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Cover */}
          <div className="relative h-56 md:h-full min-h-[200px] bg-surface-dark-4 overflow-hidden">
            {post.coverImage ? (
              <img src={post.coverImage} alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="absolute inset-0 dot-pattern flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-3xl">
                  ✍️
                </div>
              </div>
            )}
          </div>
          {/* Content */}
          <div className="p-7 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className={`badge ${bg} ${text} border border-current/20 text-xs`}>
                {post.category}
              </span>
              <span className="badge bg-white/5 text-gray-400 text-xs">Featured</span>
            </div>
            <Link to={`/blog/${post.slug}`}>
              <h2 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-brand-300 transition-colors text-balance leading-tight">
                {post.title}
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><FiCalendar size={11} />{date}</span>
                <span className="flex items-center gap-1"><FiClock size={11} />{post.readTime} min read</span>
              </div>
              <Link to={`/blog/${post.slug}`}
                className="flex items-center gap-1.5 text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors">
                Read <FiArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="card-base overflow-hidden group hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {/* Cover image */}
      <div className="relative h-44 bg-surface-dark-4 overflow-hidden flex-shrink-0">
        {post.coverImage ? (
          <img src={post.coverImage} alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 dot-pattern flex items-center justify-center">
            <span className="text-4xl opacity-30">✍️</span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className={`badge ${bg} ${text} text-xs`}>{post.category}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <Link to={`/blog/${post.slug}`}>
          <h3 className="font-display font-bold text-base text-white mb-2 group-hover:text-brand-300 transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>
        </Link>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="skill-pill">{tag}</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2.5 text-xs text-gray-500">
            <span className="flex items-center gap-1"><FiCalendar size={10} />{date}</span>
            <span className="flex items-center gap-1"><FiClock size={10} />{post.readTime}m</span>
          </div>
          <Link to={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors">
            Read <FiArrowRight size={11} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
