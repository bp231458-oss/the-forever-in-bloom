import type {
  Announcement,
  CustomerReview,
  GalleryItem,
  Product,
  StoreSettings,
} from '../types/store';

export const STUDIO_IMAGES = {
  heroBlueGingham: '/src/assets/images/hero_blue_gingham_bouquet_1797222246512.jpg',
  crimsonSimple: '/src/assets/images/bouquet_crimson_simple_1797222247270.jpg',
  lavenderMarble: '/src/assets/images/bouquet_lavender_marble_1797222247360.jpg',
  premiumPinkGypso: '/src/assets/images/bouquet_premium_pink_gypso_1797222248351.jpg',
  premiumBlueChampagne: '/src/assets/images/bouquet_premium_blue_yellow_1797222248826.jpg',
  photoKeepsake: '/src/assets/images/bouquet_photo_keepsake_1797222248702.jpg',
} as const;

export const STUDIO_IMAGE_OPTIONS = [
  { label: 'Blue Gingham Ribbon Roses', url: STUDIO_IMAGES.heroBlueGingham },
  { label: 'Crimson Gold-Bordered Roses', url: STUDIO_IMAGES.crimsonSimple },
  { label: 'Lavender Gold-Marble Trio', url: STUDIO_IMAGES.lavenderMarble },
  { label: 'Blush Pink Premium Gypsophila', url: STUDIO_IMAGES.premiumPinkGypso },
  { label: 'Sky Blue & Champagne Premium', url: STUDIO_IMAGES.premiumBlueChampagne },
  { label: 'Personalised Photo Bouquet', url: STUDIO_IMAGES.photoKeepsake },
];

export const RIBBON_COLOURS = [
  'Crimson Red',
  'Blush Pink & Dusty Rose',
  'Sky & Royal Blue',
  'Lilac & Lavender',
  'Champagne & Ivory',
  'Pastel Yellow',
  'Custom Two-Tone Mix',
];

export const WRAP_PREFERENCES = [
  'Matte Black & Gold Trim',
  'Ivory Gold-Marble Paper',
  'Pastel Pink Korean Pleated',
  'Yellow Gingham & Black Border',
  'Crisp White & Sage Trim',
  'Florist Choice (Match Roses)',
];

export const PHOTO_COUNT_PRESETS = [3, 5, 8, 10, 15];

export const DEFAULT_SETTINGS: StoreSettings = {
  whatsappNumber: '+91 6352993722',
  instagramHandle: '@theforeverinbloom',
  aboutStory:
    'The Forever in Bloom crafts handmade satin ribbon rose bouquets, personalised photo bouquets, and customised keepsakes designed to preserve special moments without ever wilting. Every bouquet is folded, arranged, and wrapped by hand to order and includes one signature The Forever in Bloom business card.',
  deliveryNote:
    'Delivery charge is calculated according to your location and confirmed directly with you once your order request is reviewed.',
  heroPhotoUrl: STUDIO_IMAGES.heroBlueGingham,
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'simple-1-rose',
    title: '1 Rose — Simple Packaging',
    category: 'Simple',
    roseCount: 1,
    packagingType: 'Simple Packaging',
    price: 99,
    priceOnRequest: false,
    description:
      'One handcrafted crimson satin ribbon rose styled in matte black gold-trimmed wrapping, complete with one The Forever in Bloom business card.',
    imageUrl: STUDIO_IMAGES.crimsonSimple,
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    sortOrder: 10,
  },
  {
    id: 'simple-3-roses',
    title: '3 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 3,
    packagingType: 'Simple Packaging',
    price: 199,
    priceOnRequest: false,
    description:
      'Three handmade satin ribbon roses arranged in clean gold-marble wrapping with your preferred ribbon colour and delicate filler accents.',
    imageUrl: STUDIO_IMAGES.lavenderMarble,
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    sortOrder: 20,
  },
  {
    id: 'simple-5-roses',
    title: '5 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 5,
    packagingType: 'Simple Packaging',
    price: 299,
    priceOnRequest: false,
    description:
      'Five everlasting hand-folded satin ribbon roses wrapped in crisp gold-trimmed sheets with baby’s breath and a matching satin bow.',
    imageUrl: STUDIO_IMAGES.heroBlueGingham,
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    sortOrder: 30,
  },
  {
    id: 'simple-7-roses',
    title: '7 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 7,
    packagingType: 'Simple Packaging',
    price: 399,
    priceOnRequest: false,
    description:
      'Seven royal blue and sky satin ribbon roses presented in pleated gingham and gold-bordered wrapping with baby’s breath.',
    imageUrl: STUDIO_IMAGES.heroBlueGingham,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 40,
  },
  {
    id: 'simple-10-roses',
    title: '10 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 10,
    packagingType: 'Simple Packaging',
    price: 599,
    priceOnRequest: false,
    description:
      'Ten sculpted satin ribbon roses wrapped neatly in ivory and blush gold-trimmed paper—ideal for birthdays and milestones.',
    imageUrl: STUDIO_IMAGES.crimsonSimple,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 50,
  },
  {
    id: 'simple-15-roses',
    title: '15 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 15,
    packagingType: 'Simple Packaging',
    price: 899,
    priceOnRequest: false,
    description:
      'Fifteen handmade lavender, blush, and cream satin ribbon roses arranged in sage-accented wrapping with flowing ribbons.',
    imageUrl: STUDIO_IMAGES.lavenderMarble,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 60,
  },
  {
    id: 'simple-20-roses',
    title: '20 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 20,
    packagingType: 'Simple Packaging',
    price: 1099,
    priceOnRequest: false,
    description:
      'Twenty everlasting lavender and ivory satin roses styled in gold-marble wrapping for memorable anniversaries and celebrations.',
    imageUrl: STUDIO_IMAGES.lavenderMarble,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 70,
  },
  {
    id: 'simple-30-roses',
    title: '30 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 30,
    packagingType: 'Simple Packaging',
    price: 1499,
    priceOnRequest: false,
    description:
      'Thirty handmade crimson and blush ribbon roses gathered in matte black gold-trimmed wrapping with a lush satin ribbon bow.',
    imageUrl: STUDIO_IMAGES.crimsonSimple,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 80,
  },
  {
    id: 'simple-50-roses',
    title: '50 Roses — Simple Packaging',
    category: 'Simple',
    roseCount: 50,
    packagingType: 'Simple Packaging',
    price: 2499,
    priceOnRequest: false,
    description:
      'Fifty handcrafted burgundy, crimson, and champagne ribbon roses crafted to last for years without fading.',
    imageUrl: STUDIO_IMAGES.crimsonSimple,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 90,
  },
  {
    id: 'premium-1-rose',
    title: '1 Rose — Premium Packaging',
    category: 'Premium',
    roseCount: 1,
    packagingType: 'Premium Packaging',
    price: 149,
    priceOnRequest: false,
    description:
      'One blush pink handmade satin ribbon rose styled in layered Korean pleated wrapping with delicate baby’s breath and a keepsake card.',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 110,
  },
  {
    id: 'premium-3-roses',
    title: '3 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 3,
    packagingType: 'Premium Packaging',
    price: 249,
    priceOnRequest: false,
    description:
      'Three handcrafted blush and dusty-rose satin ribbon roses surrounded by abundant white gypsophila and multi-layered Korean premium wrap.',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    sortOrder: 120,
  },
  {
    id: 'premium-5-roses',
    title: '5 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 5,
    packagingType: 'Premium Packaging',
    price: 399,
    priceOnRequest: false,
    description:
      'Five sky blue, royal blue, and champagne satin ribbon roses wrapped in luxury pleated layers with generous gypsophila clouds.',
    imageUrl: STUDIO_IMAGES.premiumBlueChampagne,
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    sortOrder: 130,
  },
  {
    id: 'premium-7-roses',
    title: '7 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 7,
    packagingType: 'Premium Packaging',
    price: 499,
    priceOnRequest: false,
    description:
      'Seven pastel champagne and blue handmade ribbon roses nestled in abundant white gypsophila and gold-bordered premium wrap.',
    imageUrl: STUDIO_IMAGES.premiumBlueChampagne,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 140,
  },
  {
    id: 'premium-10-roses',
    title: '10 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 10,
    packagingType: 'Premium Packaging',
    price: 699,
    priceOnRequest: false,
    description:
      'Ten handcrafted dusty rose and blush satin roses elevated with overflowing gypsophila florets and multi-fold Korean boutique wrap.',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 150,
  },
  {
    id: 'premium-15-roses',
    title: '15 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 15,
    packagingType: 'Premium Packaging',
    price: 1099,
    priceOnRequest: false,
    description:
      'Fifteen rich everlasting ribbon roses wrapped in structured Korean pleated sheets with an abundant halo of delicate gypsophila.',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 160,
  },
  {
    id: 'premium-20-roses',
    title: '20 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 20,
    packagingType: 'Premium Packaging',
    price: 1299,
    priceOnRequest: false,
    description:
      'Twenty light pink and dusty rose satin ribbon roses dressed in lush gypsophila and multi-layer luxury pleated wrapping.',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 170,
  },
  {
    id: 'premium-30-roses',
    title: '30 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 30,
    packagingType: 'Premium Packaging',
    price: 1799,
    priceOnRequest: false,
    description:
      'Thirty sky blue, cobalt, and champagne handmade satin roses styled with generous gypsophila clouds and structured Korean wrap.',
    imageUrl: STUDIO_IMAGES.premiumBlueChampagne,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 180,
  },
  {
    id: 'premium-50-roses',
    title: '50 Roses — Premium Packaging',
    category: 'Premium',
    roseCount: 50,
    packagingType: 'Premium Packaging',
    price: 2999,
    priceOnRequest: false,
    description:
      'Fifty grand satin ribbon roses presented in luxury layered Korean wrapping with abundant gypsophila and a sweeping satin bow.',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    sortOrder: 190,
  },
  {
    id: 'new-launch-photo-bouquet',
    title: 'Personalised Photo Bouquet',
    category: 'New Launch',
    roseCount: null,
    packagingType: 'Custom Photo Bouquet',
    price: null,
    priceOnRequest: true,
    description:
      'A custom keepsake photo bouquet featuring your chosen number of printed Polaroid snapshots, keepsake accents, dried gypsophila, gold-trimmed Korean wrap, and one The Forever in Bloom business card. Priced according to photo count and customisation.',
    imageUrl: STUDIO_IMAGES.photoKeepsake,
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    sortOrder: 210,
  },
];

export const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'announce-custom-gift-editions',
    title: 'Custom Twin Bouquet & Photo Keepsake Sets',
    subtitle: 'Personalised duo sets and memory photo bouquets crafted to order',
    announcementTag: 'Now Introducing',
    launchDateNote: 'Pre-Orders Open',
    description:
      'Alongside our classic single and multi-rose ribbon bouquets, we are introducing custom duo combinations pairing your choice of rose shades—from deep crimson and dusty blush to soft lilac and sky blue—with Polaroid photo keepsake stems and delicate gypsophila.',
    highlights: [
      'Choose any combination of our signature satin ribbon rose shades',
      'Optional printed memory snapshots, message tags & keepsake accents',
      'Wrapped by hand in layered Simple or Premium Korean pleated paper',
      'Includes 1 The Forever in Bloom business card with every creation',
    ],
    priceText: 'Price on Request',
    photos: [
      STUDIO_IMAGES.photoKeepsake,
      STUDIO_IMAGES.premiumBlueChampagne,
      STUDIO_IMAGES.heroBlueGingham,
    ],
    isActive: true,
    sortOrder: 10,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-blue-gingham',
    title: 'Blue Ribbon Roses in Gingham Wrap',
    caption:
      'Hand-folded sky and royal blue satin roses framed in pastel yellow gingham and matte black gold-bordered wrap.',
    category: 'Custom Colour Wrap',
    imageUrl: STUDIO_IMAGES.heroBlueGingham,
    isHero: true,
  },
  {
    id: 'gal-crimson-black-gold',
    title: 'Crimson Satin Roses with Baby’s Breath',
    caption:
      'Handmade crimson satin roses arranged with crisp baby’s breath in white and matte black gold-bordered wrap.',
    category: 'Simple Packaging',
    imageUrl: STUDIO_IMAGES.crimsonSimple,
    isHero: false,
  },
  {
    id: 'gal-lavender-marble',
    title: 'Lavender Trio in Gold Marble',
    caption:
      'Soft lilac and dusty lavender satin roses accented with delicate dried blooms in ivory gold-marble paper.',
    category: 'Simple Packaging',
    imageUrl: STUDIO_IMAGES.lavenderMarble,
    isHero: false,
  },
  {
    id: 'gal-blush-premium',
    title: 'Blush & Dusty Rose Pleated Bouquet',
    caption:
      'Handcrafted blush and dusty-rose satin roses nestled in abundant gypsophila and multi-layer Korean pleated wrap.',
    category: 'Premium Packaging',
    imageUrl: STUDIO_IMAGES.premiumPinkGypso,
    isHero: false,
  },
  {
    id: 'gal-blue-champagne-premium',
    title: 'Sky Blue & Champagne Luxury Wrap',
    caption:
      'Sky blue, cobalt, and warm champagne ribbon roses framed by a cloud of white gypsophila and dual satin bows.',
    category: 'Premium Packaging',
    imageUrl: STUDIO_IMAGES.premiumBlueChampagne,
    isHero: false,
  },
  {
    id: 'gal-photo-keepsake',
    title: 'Personalised Polaroid Photo Bouquet',
    caption:
      'Bespoke keepsake arrangement pairing printed Polaroid memories with crimson and blush satin roses.',
    category: 'Photo Bouquet',
    imageUrl: STUDIO_IMAGES.photoKeepsake,
    isHero: false,
  },
];

export const DEFAULT_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-ig-bouquet',
    customerName: 'Verified Instagram Customer',
    occasion: 'Custom Ribbon Bouquet · Handle Hidden',
    platform: 'Instagram',
    quote:
      'The bouquet was even better than I imagined. The satin fold details and wrapping looked so elegant—absolutely loved it.',
    approved: true,
  },
  {
    id: 'rev-ig-rose',
    customerName: 'Verified Instagram Customer',
    occasion: 'Single Satin Rose Gift · Handle Hidden',
    platform: 'Instagram',
    quote:
      'Thank you so much for this wonderful rose. It feels so special knowing it will never wilt.',
    approved: true,
  },
  {
    id: 'rev-wa-feedback-1',
    customerName: 'Verified WhatsApp Customer',
    occasion: 'Birthday Keepsake Order · Number Hidden',
    platform: 'WhatsApp',
    quote:
      'Oh my goodness, it is too beautiful and amazing! Loved every detail of the wrapping and colour combination.',
    approved: true,
  },
  {
    id: 'rev-wa-feedback-2',
    customerName: 'Verified WhatsApp Customer',
    occasion: 'Premium Gypsophila Bouquet · Number Hidden',
    platform: 'WhatsApp',
    quote:
      'Exceeded my expectations 100x! Truly so happy I can barely express it—it looks extraordinarily pretty in person.',
    approved: true,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function normalizeDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function generateOrderCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `FIB-${code}`;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string | null {
  const digits = normalizeDigits(phoneNumber);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatOrderWhatsAppMessage(order: {
  orderCode: string;
  customerName: string;
  contactNumber: string;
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
}): string {
  const lines = [
    "Hello The Forever in Bloom! I'd like to confirm my handmade order inquiry:",
    '',
    `Order ID: ${order.orderCode}`,
    `Customer Name: ${order.customerName}`,
    `Contact Number: ${order.contactNumber}`,
    `Product: ${order.productTitle} (${order.packagingType})`,
    ...(order.roseCount ? [`Rose Count: ${order.roseCount}`] : []),
    ...(order.photoCount
      ? [`Number of Photos: ${order.photoCount} photos (priced according to demand)`]
      : []),
    `Quantity: ${order.quantity}`,
    `Estimated Subtotal: ${
      order.priceOnRequest || order.estimatedTotal === null
        ? 'Price on Request'
        : formatINR(order.estimatedTotal)
    }`,
    `Ribbon Shade: ${order.ribbonColour}`,
    `Wrap Style: ${order.wrapPreference}`,
    `Fulfilment: ${order.fulfilmentType === 'delivery' ? 'Delivery' : 'Self-Pickup'}`,
    ...(order.deliveryAddress ? [`Location / Address: ${order.deliveryAddress}`] : []),
    ...(order.preferredDate ? [`Preferred Date: ${order.preferredDate}`] : []),
    ...(order.messageCardText ? [`Gift Card Message: "${order.messageCardText}"`] : []),
    ...(order.specialNotes ? [`Custom Notes: ${order.specialNotes}`] : []),
    '',
    'Noted: Delivery charges depend on location, and payment is 50% advance after placing the order + 50% on receiving.',
  ];
  return lines.join('\n');
}
