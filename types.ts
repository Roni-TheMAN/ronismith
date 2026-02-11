export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  tags: string[];
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}