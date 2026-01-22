export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  techStack: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon: React.ReactNode;
}
