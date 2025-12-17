

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface Expert {
  id: number;
  name: string;
  title: string;
  imageUrl: string;
  rating: number;
  specialties: string[];
}

export interface PricingTier {
  level: string;
  service: string;
  price: string;
  unit: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  timestamp?: Date;
}

export interface QuoteFormData {
  type: string;
  level: string;
  pages: string;
  deadline: string;
  subject: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  content: string;
  ctaTitle?: string;
  cta: string;
  tableOfContents?: TableOfContentsItem[];
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface DisciplinePageData {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  features: FeatureItem[];
  detailedWhy: string;
  faq: FaqItem[];
  particularityTitle: string;
}
