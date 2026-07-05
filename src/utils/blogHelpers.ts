import type { BlogCategory } from '../types/blog';

interface ColorConfig { bg: string; text: string; border: string; }

const categoryColors: Record<BlogCategory, ColorConfig> = {
  'Technology':            { bg: 'bg-brand-500/10',   text: 'text-brand-400',   border: 'border-brand-500/20' },
  'AI & Machine Learning': { bg: 'bg-violet-500/10',  text: 'text-violet-400',  border: 'border-violet-500/20' },
  'Cybersecurity':         { bg: 'bg-red-500/10',     text: 'text-red-400',     border: 'border-red-500/20' },
  'Entrepreneurship':      { bg: 'bg-amber-500/10',   text: 'text-amber-400',   border: 'border-amber-500/20' },
  'Career & Growth':       { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  'AgriTech':              { bg: 'bg-green-500/10',   text: 'text-green-400',   border: 'border-green-500/20' },
  'Tutorials':             { bg: 'bg-sky-500/10',     text: 'text-sky-400',     border: 'border-sky-500/20' },
  'Thoughts':              { bg: 'bg-pink-500/10',    text: 'text-pink-400',    border: 'border-pink-500/20' },
};

export function categoryColor(cat: BlogCategory): ColorConfig {
  return categoryColors[cat] ?? categoryColors['Technology'];
}

export const ALL_CATEGORIES: BlogCategory[] = [
  'Technology', 'AI & Machine Learning', 'Cybersecurity',
  'Entrepreneurship', 'Career & Growth', 'AgriTech', 'Tutorials', 'Thoughts',
];
