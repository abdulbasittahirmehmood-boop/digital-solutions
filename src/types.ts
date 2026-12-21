export type PageId =
  | 'home'
  | 'shop'
  | 'product'
  | 'gallery'
  | 'about'
  | 'contact'
  | 'faq';

export type GalleryCategory = string;

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  details: string;
  imageUrl: string;
  isPlaceholder?: boolean;
}

export interface StoreProduct {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  price: string;
  features: string[];
  whatsIncluded: string[];
  imageUrl: string;
  images: string[];
  gumroadLink: string;
  format?: string;
  isPlaceholder?: boolean;
}

export interface FaqItem {
  id: string;
  category: 'Downloads & Access' | 'Gumroad & Checkout' | 'Usage & Support';
  question: string;
  answer: string;
}

export interface ContactDetails {
  whatsappDisplay: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
}
