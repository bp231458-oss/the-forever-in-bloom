export type ProductCategory = 'Simple' | 'Premium' | 'New Launch';

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  roseCount: number | null;
  packagingType: string;
  price: number | null;
  priceOnRequest: boolean;
  description: string;
  imageUrl: string;
  imageFit?: 'cover' | 'contain';
  isFeatured: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface Announcement {
  id: string;
  title: string;
  subtitle: string;
  announcementTag: string;
  launchDateNote: string;
  description: string;
  highlights: string[];
  priceText: string;
  photos: string[];
  isActive: boolean;
  sortOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageUrl: string;
  isHero: boolean;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  occasion: string;
  platform: 'Instagram' | 'WhatsApp';
  quote: string;
  screenshotUrl?: string;
  approved: boolean;
}

export type OrderStatus =
  | 'Inquiry Received'
  | 'Confirmed (50% Paid)'
  | 'Handcrafting'
  | 'Ready for Delivery'
  | 'Delivered';

export const ORDER_STATUS_STEPS: OrderStatus[] = [
  'Inquiry Received',
  'Confirmed (50% Paid)',
  'Handcrafting',
  'Ready for Delivery',
  'Delivered',
];

export interface BouquetOrder {
  id: string;
  orderCode: string;
  createdAt: string;
  status: OrderStatus;
  customerName: string;
  contactNumber: string;
  productId: string;
  productTitle: string;
  packagingType: string;
  roseCount: number | null;
  photoCount: number | null;
  quantity: number;
  unitPrice: number | null;
  priceOnRequest: boolean;
  estimatedTotal: number | null;
  ribbonColour: string;
  wrapPreference: string;
  fulfilmentType: 'delivery' | 'pickup';
  deliveryAddress: string;
  preferredDate: string;
  messageCardText: string;
  specialNotes: string;
}

export interface ContactInquiry {
  id: string;
  createdAt: string;
  name: string;
  contact: string;
  message: string;
  resolved: boolean;
}

export interface StoreSettings {
  whatsappNumber: string;
  instagramHandle: string;
  aboutStory: string;
  deliveryNote: string;
  heroPhotoUrl: string;
}
