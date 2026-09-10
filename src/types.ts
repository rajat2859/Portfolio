export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl: string;
  role: string;
  features: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  highlights: string[];
  tags?: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
