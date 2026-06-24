export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  projectUrl: string;
  date: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface Skill {
  name: string;
  category: 'languages' | 'levels';
  level?: number; // percentage
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}
