export type ProficiencyLevel = 'Core' | 'Production' | 'Working' | 'Ecosystem';

export interface SkillItem {
  name: string;
  level: ProficiencyLevel;
  note: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  companyPlaceholder: string;
  periodPlaceholder: string;
  durationLabel: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'primary' | 'secondary';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  description: string;
  highlightsLabel: string;
  contributions: string[];
  stack: string[];
  categories?: string[];
  links: ProjectLink[];
  layoutVariant: 'flagship' | 'reversed' | 'editorial';
}

export interface ApproachItem {
  index: string;
  title: string;
  description: string;
  tags: string[];
  iconName: 'server' | 'database' | 'code' | 'shield' | 'layers' | 'plug';
}

export interface NavLinkItem {
  label: string;
  href: string;
}
