import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details?: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  source: 'Yelp' | 'Google' | 'Direct';
}

export interface NavItem {
  label: string;
  path: string;
  isButton?: boolean;
}

export interface Doctor {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}