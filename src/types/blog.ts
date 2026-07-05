export type BlogCategory =
  | 'Technology'
  | 'AI & Machine Learning'
  | 'Cybersecurity'
  | 'Entrepreneurship'
  | 'Career & Growth'
  | 'AgriTech'
  | 'Tutorials'
  | 'Thoughts';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;          // HTML string (rich text)
  category: BlogCategory;
  tags: string[];
  coverImage?: string;      // base64 data URL or external URL
  published: boolean;
  createdAt: string;        // ISO string
  updatedAt: string;        // ISO string
  readTime: number;         // minutes
}

export interface BlogStore {
  posts: BlogPost[];
  lastUpdated: string;
}
