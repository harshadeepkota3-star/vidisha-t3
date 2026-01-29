
export type SectionId = 'home' | 'about' | 'admissions' | 'courses' | 'contact';

export interface Course {
  id: string;
  title: string;
  subTitle: string;
  description: string;
  highlights: string[];
}

export interface NavItem {
  label: string;
  target: SectionId;
}
