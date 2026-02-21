// TypeScript types for Miền Trung Chill

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: ProductCategory;
  affiliateLinks: AffiliateLink[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface AffiliateLink {
  platform: 'shopee' | 'lazada' | 'tiki' | 'sendo';
  url: string;
  price: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: Author;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readTime: number; // in minutes
  featured?: boolean;
}

export interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  address: string;
  district: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  photos: string[];
  category: LocationCategory;
  relatedProducts?: string[]; // Product IDs
  featured?: boolean;
  tags?: string[];
  openingHours?: string;
  priceRange?: string;
}

export interface LocationCategory {
  id: string;
  name: string;
  slug: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface PartnershipFormData {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  businessType: 'restaurant' | 'specialty_seller' | 'brand' | 'other';
  message: string;
}

export interface NewsletterFormData {
  email: string;
}

export interface FilterOptions {
  categories?: string[];
  priceRange?: {
    min: number;
    max: number;
  };
  sortBy?: 'popular' | 'price-asc' | 'price-desc' | 'newest' | 'rating';
  inStockOnly?: boolean;
}
