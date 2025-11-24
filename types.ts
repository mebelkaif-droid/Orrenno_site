export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  features: string[];
}

export interface NavItem {
  label: string;
  href: string;
}