import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi';

interface Project {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  github: string;
  demo: string;
  featured: boolean;
  color: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const colorMap: Record<string, string> = {
  cyan: 'border-brand-500/20 hover:border-brand-500/40',
  violet: 'border-violet-500/20 hover:border-violet-500/40',
  emerald: 'border-emerald-500/20 hover:border-emerald-500/40',
  amber: 'border-amber-500/20 hover:border-amber-500/40',
};

const badgeColorMap: Record<string, string> = {
  cyan: 'bg-brand-500/10 text-brand-400',
  violet: 'bg-violet-500/10 text-violet-400',
  emerald: 'bg-emerald-500/10 text-emerald-400',
  amber: 'bg-amber-500/10 text-amber-400',
};

const dotColorMap: Record<string, string> = {
  cyan: 'bg-brand-400',
  violet: 'bg-violet-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={`card-base ${colorMap[project.color] || colorMap.cyan} p-6 flex flex-col group cursor-pointer transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <span className={`badge ${badgeColorMap[project.color] || badgeColorMap.cyan} text-xs`}>
          {project.categoryLabel}
        </span>
        {project.featured && (
          <span className="badge bg-white/5 text-gray-400 text-xs border border-white/10">
            Featured
          </span>
        )}
      </div>

      {/* Preview placeholder */}
      <div className="relative w-full h-36 mb-5 rounded-xl overflow-hidden bg-surface-dark-4 border border-white/[0.06]">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-3 h-3 rounded-full ${dotColorMap[project.color]} animate-pulse`} />
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="h-1.5 bg-white/10 rounded mb-1.5" />
          <div className="h-1.5 bg-white/6 rounded w-3/4" />
        </div>
      </div>

      {/* Title & Description */}
      <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-brand-300 transition-colors">
        {project.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {/* Impact highlight */}
      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-4">
        <p className="text-xs font-mono text-gray-500 mb-1">Impact</p>
        <p className="text-xs text-gray-300 leading-relaxed">{project.impact}</p>
      </div>

      {/* Technologies */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.technologies.slice(0, 4).map((tech) => (
          <span key={tech} className="skill-pill text-xs">
            {tech}
          </span>
        ))}
        {project.technologies.length > 4 && (
          <span className="skill-pill text-xs">+{project.technologies.length - 4}</span>
        )}
      </div>

      {/* Links */}
      <div className="flex items-center gap-3 pt-3 border-t border-white/[0.06]">
        <a
          href={project.github}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <FiGithub size={13} /> Code
        </a>
        <a
          href={project.demo}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <FiExternalLink size={13} /> Live Demo
        </a>
        <span className="ml-auto flex items-center gap-1 text-xs text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity">
          View Details <FiArrowRight size={11} />
        </span>
      </div>
    </motion.div>
  );
}
