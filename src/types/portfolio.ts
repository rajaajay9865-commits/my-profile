export type ProjectCategory = 'AI & NLP' | 'Full-Stack' | 'IoT & Hardware';

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  highlights: string;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
