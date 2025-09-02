import { Theme } from "../context/ThemeContext";

export interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  role: 'admin' | 'user';
  avatar?: string;
  createdAt: string;
}

export interface Service {
  id:string;
  name: string;
  platform: 'instagram' | 'facebook' | 'twitter' | 'youtube' | 'tiktok' | 'telegram';
  category: string;
  price: number; // Final price for the user (per 1000)
  providerPrice?: number; // Original price from provider (per 1000)
  minQuantity: number;
  maxQuantity: number;
  description: string;
  status: 'active' | 'inactive';
  providerId: string;
  apiServiceId: string;
}

export interface Provider {
  id: string;
  name: string;
  apiUrl: string;
  apiKey: string;
  balance: number;
  status: 'active' | 'inactive';
  rate: number;
  currency: string;
}

export interface Order {
  id: string;
  userId: string;
  serviceId: string;
  link: string;
  quantity: number;
  charge: number;
  startCount: number;
  remains: number;
  status: 'pending' | 'inprogress' | 'completed' | 'partial' | 'processing' | 'canceled';
  createdAt: string;
  completedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  details: string; // e.g., phone number, wallet address
  enabled: boolean;
  type: 'manual' | 'automatic';
  icon?: string; // e.g., 'vodafone', 'paypal'
}

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  content: string; // HTML content
  status: 'published' | 'draft';
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  logo: string | null;
  domain: string;
  paymentMethods: PaymentMethod[];
  activeLandingPage: string;
  activeTheme: Theme;
  landingPageContent: {
    headline: string;
    subheadline: string;
  };
  customPages: CustomPage[];
}
