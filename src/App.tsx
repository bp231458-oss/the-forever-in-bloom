import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AboutContactSection } from './components/AboutContactSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { Footer } from './components/Footer';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderSection } from './components/OrderSection';
import { OrderTrackerSection } from './components/OrderTrackerSection';
import { OwnerStudio } from './components/OwnerStudio';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShopSection } from './components/ShopSection';
import { StoreProvider } from './context/StoreContext';
import type { Announcement, Product } from './types/store';

function StorefrontShell() {
  const [view, setView] = useState<'store' | 'studio'>('store');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPhotoCount, setSelectedPhotoCount] = useState<number | null>(
    null
  );
  const [announcedInquiry, setAnnouncedInquiry] = useState<Announcement | null>(
    null
  );
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [trackedRef, setTrackedRef] = useState<{
    orderCode: string;
    contactNumber: string;
  } | null>(null);

  const navigateToSection = (sectionId: string) => {
    if (view !== 'store') {
      setView('store');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
        });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProduct = (
    product: Product,
    photoCount: number | null = null
  ) => {
    setAnnouncedInquiry(null);
    setSelectedProduct(product);
    setSelectedPhotoCount(photoCount);
    navigateToSection('order');
  };

  const handleInquireAnnouncement = (announcement: Announcement) => {
    setSelectedProduct(null);
    setSelectedPhotoCount(null);
    setAnnouncedInquiry(announcement);
    navigateToSection('order');
  };

  const handleTrackFromConfirmation = (
    orderCode: string,
    contactNumber: string
  ) => {
    setTrackedRef({ orderCode, contactNumber });
    navigateToSection('track-order');
  };

  if (view === 'studio') {
    return (
      <OwnerStudio
        onBackToStore={() => {
          setView('store');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF4E7] text-[#242B24]">
      <Navbar
        onNavigate={navigateToSection}
        onOrderNow={() => navigateToSection('order')}
      />

      <main className="flex-1">
        <HeroSection
          onShopNow={() => navigateToSection('shop')}
          onCustomiseGift={() => navigateToSection('order')}
          onViewDetails={(product) => setDetailProduct(product)}
        />

        <ShopSection
          onSelectProduct={(product) => handleSelectProduct(product, null)}
          onViewDetails={(product) => setDetailProduct(product)}
        />

        <AnnouncementsSection
          onInquireAnnouncement={handleInquireAnnouncement}
        />

        <OrderSection
          selectedProduct={selectedProduct}
          selectedPhotoCount={selectedPhotoCount}
          announcedInquiry={announcedInquiry}
          onTrackOrder={handleTrackFromConfirmation}
        />

        <OrderTrackerSection prefillOrder={trackedRef} />

        <GalleryReviewsSection />

        <AboutContactSection />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenOwnerStudio={() => {
          setView('studio');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onOrderProduct={(product, count) => handleSelectProduct(product, count)}
      />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
      <Analytics />
    </StoreProvider>
  );
}
