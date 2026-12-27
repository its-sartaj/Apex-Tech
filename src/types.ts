export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  technologies: string[];
  features: string[];
  deliverables: string[];
  timeline: string;
  popularFor: string;
  relatedProjectSlugs: string[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: 'web' | 'uiux' | 'seo' | 'marketing';
  seoTitle: string;
  seoDescription: string;
  summary: string;
  fullDescription: string;
  challenge: string;
  approach: string;
  imageUrl: string;
  galleryImages?: string[];
  impactMetrics: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  gradientBg: string;
  accentColor: string;
}

export interface ProcessStage {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  activities: string[];
  deliverable: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl?: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface Inquiry {
  id: string;
  type: 'contact_form' | 'consultation_modal';
  name: string;
  email: string;
  phone: string;
  service: string;
  scope?: string;
  message?: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'closed';
}
