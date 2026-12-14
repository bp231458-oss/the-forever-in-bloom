import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_GALLERY,
  DEFAULT_PRODUCTS,
  DEFAULT_REVIEWS,
  DEFAULT_SETTINGS,
  generateOrderCode,
  normalizeDigits,
} from '../data/defaults';
import type {
  Announcement,
  BouquetOrder,
  ContactInquiry,
  CustomerReview,
  GalleryItem,
  OrderStatus,
  Product,
  StoreSettings,
} from '../types/store';

const STORAGE_KEY = 'forever_in_bloom_store_v3';
const LEGACY_STORAGE_KEYS = [
  'forever_in_bloom_store_v2',
  'forever_in_bloom_store_v1',
];

interface PersistedStore {
  settings: StoreSettings;
  products: Product[];
  announcements: Announcement[];
  gallery: GalleryItem[];
  reviews: CustomerReview[];
  orders: BouquetOrder[];
  inquiries: ContactInquiry[];
}

function loadStore(): PersistedStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      let legacyOrders: BouquetOrder[] = [];
      let legacyInquiries: ContactInquiry[] = [];
      for (const key of LEGACY_STORAGE_KEYS) {
        try {
          const legacyRaw = localStorage.getItem(key);
          if (legacyRaw) {
            const legacyParsed = JSON.parse(legacyRaw) as Partial<PersistedStore>;
            if (Array.isArray(legacyParsed.orders) && legacyOrders.length === 0) {
              legacyOrders = legacyParsed.orders;
            }
            if (Array.isArray(legacyParsed.inquiries) && legacyInquiries.length === 0) {
              legacyInquiries = legacyParsed.inquiries;
            }
          }
        } catch {
          // Ignore legacy parse issues
        }
      }
      return {
        settings: DEFAULT_SETTINGS,
        products: DEFAULT_PRODUCTS,
        announcements: DEFAULT_ANNOUNCEMENTS,
        gallery: DEFAULT_GALLERY,
        reviews: DEFAULT_REVIEWS,
        orders: legacyOrders,
        inquiries: legacyInquiries,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
      products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : DEFAULT_PRODUCTS,
      announcements: Array.isArray(parsed.announcements) ? parsed.announcements : DEFAULT_ANNOUNCEMENTS,
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_GALLERY,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : DEFAULT_REVIEWS,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return {
      settings: DEFAULT_SETTINGS,
      products: DEFAULT_PRODUCTS,
      announcements: DEFAULT_ANNOUNCEMENTS,
      gallery: DEFAULT_GALLERY,
      reviews: DEFAULT_REVIEWS,
      orders: [],
      inquiries: [],
    };
  }
}

interface StoreContextValue extends PersistedStore {
  lastOrderRef: { orderCode: string; contactNumber: string } | null;
  submitOrder: (input: Omit<BouquetOrder, 'id' | 'orderCode' | 'createdAt' | 'status'>) => BouquetOrder;
  lookupOrder: (orderCode: string, contactNumber: string) => BouquetOrder | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  saveProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  saveAnnouncement: (announcement: Announcement) => void;
  deleteAnnouncement: (announcementId: string) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  addReview: (review: Omit<CustomerReview, 'id'>) => void;
  deleteReview: (id: string) => void;
  submitInquiry: (input: { name: string; contact: string; message: string }) => ContactInquiry;
  toggleInquiryResolved: (id: string) => void;
  updateSettings: (next: Partial<StoreSettings>) => void;
  resetStoreDefaults: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<PersistedStore>(() => loadStore());
  const [lastOrderRef, setLastOrderRef] = useState<{
    orderCode: string;
    contactNumber: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [store]);

  const submitOrder: StoreContextValue['submitOrder'] = (input) => {
    const orderCode = generateOrderCode();
    const order: BouquetOrder = {
      ...input,
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      orderCode,
      createdAt: new Date().toISOString(),
      status: 'Inquiry Received',
    };
    setStore((prev) => ({ ...prev, orders: [order, ...prev.orders] }));
    setLastOrderRef({ orderCode: order.orderCode, contactNumber: order.contactNumber });
    return order;
  };

  const lookupOrder: StoreContextValue['lookupOrder'] = (orderCode, contactNumber) => {
    const cleanCode = orderCode.trim().toUpperCase();
    const cleanDigits = normalizeDigits(contactNumber);
    if (!cleanCode || cleanDigits.length < 8) return null;
    return (
      store.orders.find((o) => {
        const storedDigits = normalizeDigits(o.contactNumber);
        const phoneMatches =
          storedDigits === cleanDigits ||
          (storedDigits.length >= 10 &&
            cleanDigits.length >= 10 &&
            storedDigits.slice(-10) === cleanDigits.slice(-10));
        return o.orderCode.toUpperCase() === cleanCode && phoneMatches;
      }) ?? null
    );
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setStore((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  };

  const deleteOrder = (orderId: string) => {
    setStore((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.id !== orderId),
    }));
  };

  const saveProduct = (product: Product) => {
    setStore((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      const products = exists
        ? prev.products.map((p) => (p.id === product.id ? product : p))
        : [...prev.products, product];
      return { ...prev, products: products.sort((a, b) => a.sortOrder - b.sortOrder) };
    });
  };

  const deleteProduct = (productId: string) => {
    setStore((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const saveAnnouncement = (announcement: Announcement) => {
    setStore((prev) => {
      const exists = prev.announcements.some((a) => a.id === announcement.id);
      const announcements = exists
        ? prev.announcements.map((a) => (a.id === announcement.id ? announcement : a))
        : [announcement, ...prev.announcements];
      return { ...prev, announcements };
    });
  };

  const deleteAnnouncement = (announcementId: string) => {
    setStore((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== announcementId),
    }));
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const nextItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    setStore((prev) => ({ ...prev, gallery: [nextItem, ...prev.gallery] }));
  };

  const deleteGalleryItem = (id: string) => {
    setStore((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  const addReview = (review: Omit<CustomerReview, 'id'>) => {
    const nextReview: CustomerReview = {
      ...review,
      id: `rev-${Date.now()}`,
    };
    setStore((prev) => ({ ...prev, reviews: [nextReview, ...prev.reviews] }));
  };

  const deleteReview = (id: string) => {
    setStore((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
    }));
  };

  const submitInquiry: StoreContextValue['submitInquiry'] = ({ name, contact, message }) => {
    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      contact: contact.trim(),
      message: message.trim(),
      resolved: false,
    };
    setStore((prev) => ({ ...prev, inquiries: [inquiry, ...prev.inquiries] }));
    return inquiry;
  };

  const toggleInquiryResolved = (id: string) => {
    setStore((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === id ? { ...inq, resolved: !inq.resolved } : inq
      ),
    }));
  };

  const updateSettings = (next: Partial<StoreSettings>) => {
    setStore((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...next },
    }));
  };

  const resetStoreDefaults = () => {
    setStore({
      settings: DEFAULT_SETTINGS,
      products: DEFAULT_PRODUCTS,
      announcements: DEFAULT_ANNOUNCEMENTS,
      gallery: DEFAULT_GALLERY,
      reviews: DEFAULT_REVIEWS,
      orders: [],
      inquiries: [],
    });
    setLastOrderRef(null);
  };

  return (
    <StoreContext.Provider
      value={{
        ...store,
        lastOrderRef,
        submitOrder,
        lookupOrder,
        updateOrderStatus,
        deleteOrder,
        saveProduct,
        deleteProduct,
        saveAnnouncement,
        deleteAnnouncement,
        addGalleryItem,
        deleteGalleryItem,
        addReview,
        deleteReview,
        submitInquiry,
        toggleInquiryResolved,
        updateSettings,
        resetStoreDefaults,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
