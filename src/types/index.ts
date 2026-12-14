import type { LucideIcon } from 'lucide-react';

export interface FAQ {
  question: string;
  answer: string;
}

export type DepartmentCategory =
  | 'Heart & Lung'
  | 'Brain & Nerves'
  | 'Bones & Joints'
  | 'Women & Children'
  | 'Cancer Care'
  | 'Skin, Eye & ENT'
  | 'Digestive & Renal'
  | 'Surgery'
  | 'Diagnostics & Emergency'
  | 'Mental Health'
  | 'Primary Care'
  | 'Oral Health';

export interface Department {
  slug: string;
  name: string;
  category: DepartmentCategory;
  icon: LucideIcon;
  tagline: string;
  shortDescription: string;
  intro: string[];
  conditions: string[];
  treatments: string[];
  diagnostics: string[];
  facilities: string[];
  faqs: FAQ[];
  image?: string;
  featured?: boolean;
  location: string;
  phoneExtension: string;
}

export interface Doctor {
  slug: string;
  name: string;
  title: string;
  departmentSlug: string;
  specialty: string;
  qualifications: string[];
  experience: number;
  consultationFee: number;
  languages: string[];
  bio: string[];
  expertise: string[];
  availabilityDays: number[];
  hours: string;
  acceptingNew: boolean;
  image: string;
  featured?: boolean;
  location: string;
}

export type ServiceCategory = 'Emergency' | 'Diagnostics' | 'Surgery' | 'Care' | 'Support';

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  icon: LucideIcon;
  tagline: string;
  shortDescription: string;
  overview: string[];
  whoMayNeed: string[];
  facilities: string[];
  preparation: string[];
  relatedDepartments: string[];
  faqs: FAQ[];
  image?: string;
  featured?: boolean;
}

export type ArticleCategory =
  | 'Heart Health'
  | 'Mental Health'
  | 'Nutrition'
  | "Women's Health"
  | "Children's Health"
  | 'Fitness'
  | 'Preventive Care'
  | 'General Wellness';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  image: string;
  imageAlt: string;
  author: {
    name: string;
    role: string;
    initials: string;
  };
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  featured?: boolean;
  sections: ArticleSection[];
  takeaways: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  context: string;
  department: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: 'Architecture' | 'Clinical spaces' | 'Healing gardens' | 'Hospital life';
  width: number;
  height: number;
}

export interface Appointment {
  id: string;
  reference: string;
  userId?: string;
  patientName: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  departmentSlug: string;
  doctorSlug: string;
  date: string;
  time: string;
  type: 'In-person consultation' | 'Follow-up consultation' | 'Second opinion';
  reason?: string;
  status: 'upcoming' | 'cancelled';
  createdAt: string;
}

export interface PatientAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
}

export interface PatientSession {
  userId: string;
  remember: boolean;
  signedInAt: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface PatientGuideSection {
  id: string;
  title: string;
  intro: string;
  bullets: string[];
  note?: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  salary: string;
  summary: string;
}

export interface ContactDepartment {
  name: string;
  extension: string;
  location: string;
}

export interface Facility {
  title: string;
  description: string;
  image: string;
  alt: string;
  location: string;
}

export interface FaqGroup {
  category: string;
  items: FAQ[];
}

export interface LeadershipMember {
  doctorSlug: string;
  role: string;
  note: string;
}
