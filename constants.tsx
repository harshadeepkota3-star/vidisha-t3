
import { NavItem, Course } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Admissions', target: 'admissions' },
  { label: 'Courses', target: 'courses' },
  { label: 'Contact', target: 'contact' },
];

export const COURSES: Course[] = [
  {
    id: 'science',
    title: 'Science',
    subTitle: 'PCM / PCB / PCMB',
    description: 'A rigorous curriculum designed for future engineers and doctors with state-of-the-art laboratory access.',
    highlights: ['Special JEE/NEET Coaching', 'Advanced Labs', 'Research Orientation'],
  },
  {
    id: 'commerce',
    title: 'Commerce',
    subTitle: 'Business & Finance',
    description: 'Empowering students with financial literacy, accounting expertise, and business management fundamentals.',
    highlights: ['CA Foundation Prep', 'Stock Market Basics', 'Internship Programs'],
  },
  {
    id: 'arts',
    title: 'Arts',
    subTitle: 'Humanities & Social Sciences',
    description: 'Cultivating critical thinking through the study of history, psychology, and literature.',
    highlights: ['Creative Writing', 'Civil Services Foundation', 'Liberal Arts Focus'],
  },
];

export const COLORS = {
  royalSkyBlue: '#407294', // Royal Matte Sky Blue
  gold: '#C5A059',         // Soft Metallic Gold
  silver: '#94A3B8',       // Brushed Silver
  slateDark: '#1E293B',    // Dark Slate for primary text
  background: '#F8FAFC',   // Airy background
};
