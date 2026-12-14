import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatINR,
  STUDIO_IMAGE_OPTIONS,
} from '../data/defaults';
import {
  ORDER_STATUS_STEPS,
  type Announcement,
  type OrderStatus,
  type Product,
  type ProductCategory,
} from '../types/store';

interface OwnerStudioProps {
  onBackToStore: () => void;
}

type StudioTab =
  | 'orders'
  | 'products'
  | 'announcements'
  | 'gallery'
  | 'settings';

export function OwnerStudio({ onBackToStore }: OwnerStudioProps) {
  const {
    orders,
    products,
    announcements,
    gallery,
    reviews,
    inquiries,
    settings,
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
    toggleInquiryResolved,
    updateSettings,
    resetStoreDefaults,
  } = useStore();

  const [tab, setTab] = useState<StudioTab>('orders');
  const [savedNotice, setSavedNotice] = useState('');

  // Product editor state
  const [newProdTitle, setNewProdTitle] = useState('');
  const [newProdCategory, setNewProdCategory] =
    useState<ProductCategory>('Simple');
  const [newProdRoses, setNewProdRoses] = useState('5');
  const [newProdPrice, setNewProdPrice] = useState('299');
  const [newProdOnRequest, setNewProdOnRequest] = useState(false);
  const [newProdImage, setNewProdImage] = useState<string>(
    STUDIO_IMAGE_OPTIONS[0].url
  );
  const [newProdDesc, setNewProdDesc] = useState('');

  // Announcement editor state
  const [annTitle, setAnnTitle] = useState('');
  const [annSubtitle, setAnnSubtitle] = useState('');
  const [annPriceText, setAnnPriceText] = useState('Price on Request');
  const [annDesc, setAnnDesc] = useState('');
  const [annPhoto, setAnnPhoto] = useState<string>(STUDIO_IMAGE_OPTIONS[5].url);

  // Gallery + review quick add state
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState('Handmade Bouquet');
  const [galCaption, setGalCaption] = useState('');
  const [galImage, setGalImage] = useState<string>(STUDIO_IMAGE_OPTIONS[0].url);

  const [revName, setRevName] = useState('Verified Instagram Customer');
  const [revOccasion, setRevOccasion] = useState(
    'Custom Bouquet · Handle Hidden'
  );
  const [revPlatform, setRevPlatform] = useState<'Instagram' | 'WhatsApp'>(
    'Instagram'
  );
  const [revQuote, setRevQuote] = useState('');

  // Settings draft state
  const [waDraft, setWaDraft] = useState(settings.whatsappNumber);
  const [igDraft, setIgDraft] = useState(settings.instagramHandle);
  const [aboutDraft, setAboutDraft] = useState(settings.aboutStory);
  const [deliveryDraft, setDeliveryDraft] = useState(settings.deliveryNote);

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdTitle.trim()) return;
    const packagingType =
      newProdCategory === 'Simple'
        ? 'Simple Packaging'
        : newProdCategory === 'Premium'
          ? 'Premium Packaging'
          : 'Custom Photo Bouquet';
    const next: Product = {
      id: `prod-${Date.now()}`,
      title: newProdTitle.trim(),
      category: newProdCategory,
      roseCount: newProdRoses ? Number(newProdRoses) : null,
      packagingType,
      price: newProdOnRequest ? null : Number(newProdPrice) || 0,
      priceOnRequest: newProdOnRequest,
      description:
        newProdDesc.trim() ||
        'Handcrafted satin ribbon rose bouquet made to order with one The Forever in Bloom business card.',
      imageUrl: newProdImage,
      isFeatured: false,
      isNewArrival: newProdCategory === 'New Launch',
      isActive: true,
      sortOrder: products.length * 10 + 10,
    };
    saveProduct(next);
    setNewProdTitle('');
    setNewProdDesc('');
    flashNotice('Bouquet added to catalog.');
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim()) return;
    const next: Announcement = {
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      subtitle: annSubtitle.trim() || 'Made to order by The Forever in Bloom',
      announcementTag: 'New Release',
      launchDateNote: 'Pre-Orders Open',
      description: annDesc.trim(),
      highlights: [
        'Custom ribbon rose shades crafted to order',
        'Includes 1 The Forever in Bloom business card',
      ],
      priceText: annPriceText.trim() || 'Price on Request',
      photos: [annPhoto],
      isActive: true,
      sortOrder: 5,
    };
    saveAnnouncement(next);
    setAnnTitle('');
    setAnnSubtitle('');
    setAnnDesc('');
    flashNotice('Announcement published.');
  };

  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim()) return;
    addGalleryItem({
      title: galTitle.trim(),
      category: galCategory.trim() || 'Handmade Bouquet',
      caption: galCaption.trim(),
      imageUrl: galImage,
      isHero: false,
    });
    setGalTitle('');
    setGalCaption('');
    flashNotice('Gallery photo added.');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revQuote.trim()) return;
    addReview({
      customerName: revName.trim() || 'Verified Customer',
      occasion: revOccasion.trim(),
      platform: revPlatform,
      quote: revQuote.trim(),
      approved: true,
    });
    setRevQuote('');
    flashNotice('Verified customer review added.');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      whatsappNumber: waDraft.trim(),
      instagramHandle: igDraft.trim(),
      aboutStory: aboutDraft.trim(),
      deliveryNote: deliveryDraft.trim(),
    });
    flashNotice('Store settings saved.');
  };

  const studioTabs: { id: StudioTab; label: string }[] = [
    { id: 'orders', label: `Orders (${orders.length})` },
    { id: 'products', label: `Catalog (${products.length})` },
    { id: 'announcements', label: `Announcements (${announcements.length})` },
    { id: 'gallery', label: 'Gallery & Reviews' },
    { id: 'settings', label: `Inquiries (${inquiries.length}) & Settings` },
  ];

  return (
    <div className="min-h-screen bg-[#EEF4E7] text-[#242B24]">
      <header className="sticky top-0 z-40 bg-[#EEF4E7]/95 backdrop-blur-sm border-b border-[#233E33]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <span className="font-display italic text-2xl font-semibold text-[#233E33] whitespace-nowrap shrink-0">
            The Forever in Bloom — Owner Studio
          </span>

          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Storefront
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E4EDDA] border border-[#233E33]/12 rounded-xl"
          >
            {studioTabs.map((item) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={tab === item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[38px] ${
                  tab === item.id
                    ? 'bg-[#233E33] text-[#EEF4E7]'
                    : 'text-[#242B24] hover:bg-[#F6FAF1]/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {savedNotice && (
            <p
              role="status"
              className="text-xs font-semibold text-[#233E33] inline-flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              {savedNotice}
            </p>
          )}
        </div>

        {/* ORDERS TAB */}
        {tab === 'orders' && (
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h1 className="font-display text-3xl font-bold text-[#233E33]">
                Customer Order Inquiries
              </h1>
              <p className="text-xs text-[#4E5A4F]">
                Status updates sync immediately with the storefront Order
                Tracker.
              </p>
            </div>

            {orders.length === 0 ? (
              <div className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-10 text-center">
                <p className="font-display text-2xl font-bold text-[#233E33]">
                  No orders yet
                </p>
                <p className="text-sm text-[#4E5A4F] mt-1">
                  Submit a custom bouquet order on the storefront to manage and
                  track it here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const customerWaUrl = buildWhatsAppUrl(
                    order.contactNumber,
                    `Hello ${order.customerName}! Update from The Forever in Bloom on your order ${order.orderCode} (${order.productTitle}): Current status is "${order.status}".`
                  );
                  return (
                    <article
                      key={order.id}
                      className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E5A4F]">
                            <span className="font-mono-tabular font-bold text-[#233E33]">
                              {order.orderCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {new Date(order.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <h2 className="font-display text-2xl font-bold text-[#233E33] mt-1">
                            {order.customerName} — {order.productTitle} ×{' '}
                            {order.quantity}
                          </h2>
                          <p className="text-xs text-[#4E5A4F] mt-0.5 font-mono-tabular">
                            {order.contactNumber} ·{' '}
                            {order.priceOnRequest ||
                            order.estimatedTotal === null
                              ? 'Price on Request'
                              : formatINR(order.estimatedTotal)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="sr-only" htmlFor={`status-${order.id}`}>
                            Order status
                          </label>
                          <select
                            id={`status-${order.id}`}
                            value={order.status}
                            onChange={(e) => {
                              updateOrderStatus(
                                order.id,
                                e.target.value as OrderStatus
                              );
                              flashNotice(
                                `Updated ${order.orderCode} to ${e.target.value}`
                              );
                            }}
                            className="px-3 py-2 text-xs font-semibold bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#233E33] min-h-[40px]"
                          >
                            {ORDER_STATUS_STEPS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>

                          {customerWaUrl && (
                            <a
                              href={customerWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#233E33] border border-[#233E33]/25 bg-[#EEF4E7] rounded-lg hover:bg-[#E4EDDA] min-h-[40px]"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              Message
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => deleteOrder(order.id)}
                            className="p-2 text-[#9E2A3B] hover:bg-[#FBECEF] rounded-lg cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
                            aria-label={`Delete order ${order.orderCode}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#233E33]/10 text-xs text-[#4E5A4F]">
                        <div>
                          <span className="font-semibold text-[#233E33]">
                            Styling:{' '}
                          </span>
                          {order.ribbonColour} · {order.wrapPreference}
                          {order.photoCount
                            ? ` · ${order.photoCount} photos`
                            : ''}
                        </div>
                        <div>
                          <span className="font-semibold text-[#233E33]">
                            Fulfilment:{' '}
                          </span>
                          {order.fulfilmentType === 'delivery'
                            ? order.deliveryAddress
                            : 'Self-Pickup'}
                        </div>
                        <div>
                          <span className="font-semibold text-[#233E33]">
                            Preferred Date:{' '}
                          </span>
                          {order.preferredDate || 'Flexible'}
                        </div>
                      </div>

                      {(order.messageCardText || order.specialNotes) && (
                        <div className="text-xs text-[#242B24] space-y-1 bg-[#EEF4E7] rounded-lg p-3">
                          {order.messageCardText && (
                            <p>
                              <span className="font-semibold text-[#233E33]">
                                Gift Note:{' '}
                              </span>
                              “{order.messageCardText}”
                            </p>
                          )}
                          {order.specialNotes && (
                            <p>
                              <span className="font-semibold text-[#233E33]">
                                Notes:{' '}
                              </span>
                              {order.specialNotes}
                            </p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* PRODUCTS TAB */}
        {tab === 'products' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddProduct}
              className="lg:col-span-5 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Add New Bouquet
              </h2>

              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newProdTitle}
                  onChange={(e) => setNewProdTitle(e.target.value)}
                  placeholder="e.g. 12 Roses — Premium Packaging"
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#233E33] mb-1">
                    Category
                  </label>
                  <select
                    value={newProdCategory}
                    onChange={(e) =>
                      setNewProdCategory(e.target.value as ProductCategory)
                    }
                    className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                  >
                    <option value="Simple">Simple</option>
                    <option value="Premium">Premium</option>
                    <option value="New Launch">New Launch</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#233E33] mb-1">
                    Rose Count
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newProdRoses}
                    onChange={(e) => setNewProdRoses(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-semibold text-[#233E33] mb-1">
                    Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={newProdOnRequest}
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px] disabled:opacity-50"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-[#242B24] pt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProdOnRequest}
                    onChange={(e) => setNewProdOnRequest(e.target.checked)}
                  />
                  Price on Request
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Studio Photograph
                </label>
                <select
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                >
                  {STUDIO_IMAGE_OPTIONS.map((opt) => (
                    <option key={opt.url} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Describe ribbon shades, wrapping paper, and inclusions..."
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] cursor-pointer min-h-[44px]"
              >
                <Plus className="w-4 h-4" />
                Add to Catalog
              </button>
            </form>

            <div className="lg:col-span-7 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Active Bouquet Catalog
              </h2>
              <div className="divide-y divide-[#233E33]/10">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#233E33] truncate">
                        {prod.title}
                      </p>
                      <p className="text-xs text-[#4E5A4F] tabular-nums">
                        {prod.packagingType} ·{' '}
                        {prod.priceOnRequest || prod.price === null
                          ? 'Price on Request'
                          : formatINR(prod.price)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          saveProduct({ ...prod, isActive: !prod.isActive });
                          flashNotice(
                            prod.isActive
                              ? `Hidden "${prod.title}"`
                              : `Published "${prod.title}"`
                          );
                        }}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                          prod.isActive
                            ? 'bg-[#E4EDDA] text-[#233E33] border-[#233E33]/25'
                            : 'bg-[#EEF4E7] text-[#4E5A4F] border-[#233E33]/15'
                        }`}
                      >
                        {prod.isActive ? 'Visible' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(prod.id)}
                        className="p-2 text-[#9E2A3B] hover:bg-[#FBECEF] rounded-lg cursor-pointer"
                        aria-label={`Delete ${prod.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ANNOUNCEMENTS TAB */}
        {tab === 'announcements' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddAnnouncement}
              className="lg:col-span-5 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Publish Announcement
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Headline
                </label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g. Valentine's Ribbon & Photo Duo"
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={annSubtitle}
                  onChange={(e) => setAnnSubtitle(e.target.value)}
                  placeholder="Short editorial subheading"
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Price Label
                </label>
                <input
                  type="text"
                  value={annPriceText}
                  onChange={(e) => setAnnPriceText(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Preview Image
                </label>
                <select
                  value={annPhoto}
                  onChange={(e) => setAnnPhoto(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                >
                  {STUDIO_IMAGE_OPTIONS.map((opt) => (
                    <option key={opt.url} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Details
                </label>
                <textarea
                  rows={3}
                  required
                  value={annDesc}
                  onChange={(e) => setAnnDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] cursor-pointer min-h-[44px]"
              >
                Publish Announcement
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#9E4D5D]">
                      {ann.announcementTag} · {ann.priceText}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#233E33] mt-1">
                      {ann.title}
                    </h3>
                    <p className="text-sm text-[#4E5A4F] mt-1">
                      {ann.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteAnnouncement(ann.id)}
                    className="p-2 text-[#9E2A3B] hover:bg-[#FBECEF] rounded-lg cursor-pointer shrink-0"
                    aria-label={`Delete ${ann.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GALLERY & REVIEWS TAB */}
        {tab === 'gallery' && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Gallery Photos ({gallery.length})
              </h2>
              <form onSubmit={handleAddGallery} className="space-y-3">
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="Photo title"
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value)}
                    placeholder="Category"
                    className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                  />
                  <select
                    value={galImage}
                    onChange={(e) => setGalImage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                  >
                    {STUDIO_IMAGE_OPTIONS.map((opt) => (
                      <option key={opt.url} value={opt.url}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  placeholder="Short caption"
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] cursor-pointer min-h-[40px]"
                >
                  Add Gallery Photo
                </button>
              </form>

              <div className="divide-y divide-[#233E33]/10 pt-2">
                {gallery.map((g) => (
                  <div
                    key={g.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="truncate font-medium text-[#233E33]">
                      {g.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteGalleryItem(g.id)}
                      className="p-1.5 text-[#9E2A3B] hover:bg-[#FBECEF] rounded-lg cursor-pointer"
                      aria-label={`Remove ${g.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Verified Customer Reviews ({reviews.length})
              </h2>
              <form onSubmit={handleAddReview} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Customer display label"
                    className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                  />
                  <select
                    value={revPlatform}
                    onChange={(e) =>
                      setRevPlatform(e.target.value as 'Instagram' | 'WhatsApp')
                    }
                    className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={revOccasion}
                  onChange={(e) => setRevOccasion(e.target.value)}
                  placeholder="Occasion / privacy note"
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
                <textarea
                  rows={2}
                  required
                  value={revQuote}
                  onChange={(e) => setRevQuote(e.target.value)}
                  placeholder="Customer quote..."
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] cursor-pointer min-h-[40px]"
                >
                  Add Review
                </button>
              </form>

              <div className="divide-y divide-[#233E33]/10 pt-2">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="py-2.5 flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#233E33]">
                        {r.customerName} · {r.platform}
                      </p>
                      <p className="text-[#4E5A4F] mt-0.5 italic">
                        “{r.quote}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteReview(r.id)}
                      className="p-1.5 text-[#9E2A3B] hover:bg-[#FBECEF] rounded-lg cursor-pointer shrink-0"
                      aria-label={`Remove review by ${r.customerName}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* INQUIRIES & SETTINGS TAB */}
        {tab === 'settings' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSaveSettings}
              className="lg:col-span-6 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Storefront Settings
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  WhatsApp Order Number
                </label>
                <input
                  type="text"
                  value={waDraft}
                  onChange={(e) => setWaDraft(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Instagram Handle
                </label>
                <input
                  type="text"
                  value={igDraft}
                  onChange={(e) => setIgDraft(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg min-h-[42px]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  About Story
                </label>
                <textarea
                  rows={4}
                  value={aboutDraft}
                  onChange={(e) => setAboutDraft(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#233E33] mb-1">
                  Delivery Note
                </label>
                <textarea
                  rows={2}
                  value={deliveryDraft}
                  onChange={(e) => setDeliveryDraft(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] cursor-pointer min-h-[42px]"
                >
                  Save Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetStoreDefaults();
                    flashNotice('Storefront reset to default catalog.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#4E5A4F] hover:text-[#9E2A3B] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Demo Data
                </button>
              </div>
            </form>

            <div className="lg:col-span-6 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 boutique-shadow space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#233E33]">
                Customer Inquiries ({inquiries.length})
              </h2>
              {inquiries.length === 0 ? (
                <p className="text-sm text-[#4E5A4F]">
                  Messages sent from the Contact form will appear here.
                </p>
              ) : (
                <div className="divide-y divide-[#233E33]/10">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="py-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-[#233E33]">
                          {inq.name}{' '}
                          <span className="font-normal text-xs text-[#4E5A4F]">
                            ({inq.contact})
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleInquiryResolved(inq.id)}
                          className="text-xs font-semibold text-[#233E33] underline underline-offset-4 cursor-pointer"
                        >
                          {inq.resolved ? 'Resolved' : 'Mark Resolved'}
                        </button>
                      </div>
                      <p className="text-xs text-[#242B24] leading-relaxed">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
