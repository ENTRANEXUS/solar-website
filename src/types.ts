export interface Product {
  id: string;
  name: string;
  category: 'panels' | 'storage' | 'inverters' | 'ev-smart';
  tagline: string;
  efficiency?: string;
  powerOutput?: string;
  capacity?: string;
  warranty: string;
  description: string;
  features: string[];
  imageUrl: string;
  badge?: string;
  specs: { [key: string]: string };
}

export interface ServiceItem {
  id: string;
  type: 'residential' | 'commercial' | 'maintenance';
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  highlight: string;
  stats: { label: string; value: string };
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'residential' | 'commercial' | 'industrial' | 'agricultural';
  location: string;
  systemSize: string;
  panelsCount: number;
  batteryStorage?: string;
  annualProduction: string;
  annualSavings: string;
  co2Offset: string;
  imageUrl: string;
  completionYear: string;
  clientFeedback: string;
  clientName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  system: string;
  savedMonthly: string;
  comment: string;
  avatarUrl: string;
  date: string;
  verified: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  recommendedFor: string;
  systemSize: string;
  basePrice: number;
  estimatedMonthlyLoan: number;
  federalCreditAmount: number;
  netPrice: number;
  annualProduction: string;
  features: string[];
  popular?: boolean;
  tier: 'starter' | 'popular' | 'commercial';
}

export interface FaqItem {
  id: string;
  category: 'cost-financing' | 'installation-roof' | 'battery-storage' | 'incentives-grid';
  question: string;
  answer: string;
}

export interface QuoteFormData {
  fullName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  zipCode: string;
  propertyType: 'residential' | 'commercial';
  monthlyElectricBill: number;
  roofType: string;
  interestInBattery: boolean;
  preferredTimeline: string;
  notes?: string;
}
