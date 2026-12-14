import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatINR,
  formatOrderWhatsAppMessage,
  PHOTO_COUNT_PRESETS,
  RIBBON_COLOURS,
  WRAP_PREFERENCES,
} from '../data/defaults';
import type { Announcement, BouquetOrder, Product } from '../types/store';

interface OrderSectionProps {
  selectedProduct: Product | null;
  selectedPhotoCount: number | null;
  announcedInquiry: Announcement | null;
  onTrackOrder: (orderCode: string, phone: string) => void;
}

export function OrderSection({
  selectedProduct,
  selectedPhotoCount,
  announcedInquiry,
  onTrackOrder,
}: OrderSectionProps) {
  const { products, settings, submitOrder } = useStore();
  const activeProducts = useMemo(
    () =>
      products
        .filter((p) => p.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [products]
  );

  const [productId, setProductId] = useState<string>(
    selectedProduct?.id || activeProducts[0]?.id || 'simple-5-roses'
  );
  const [quantity, setQuantity] = useState(1);
  const [photoCount, setPhotoCount] = useState(5);
  const [ribbonColour, setRibbonColour] = useState(RIBBON_COLOURS[0]);
  const [wrapPreference, setWrapPreference] = useState(WRAP_PREFERENCES[0]);
  const [fulfilmentType, setFulfilmentType] = useState<'delivery' | 'pickup'>(
    'delivery'
  );
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [messageCardText, setMessageCardText] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<BouquetOrder | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setProductId(selectedProduct.id);
      if (selectedPhotoCount && selectedPhotoCount > 0) {
        setPhotoCount(selectedPhotoCount);
      }
      setConfirmedOrder(null);
      setFormError('');
    }
  }, [selectedProduct, selectedPhotoCount]);

  useEffect(() => {
    if (announcedInquiry) {
      const photoItem =
        activeProducts.find((p) => p.category === 'New Launch') ||
        activeProducts[0];
      if (photoItem) setProductId(photoItem.id);
      setSpecialNotes(
        `Pre-order / inquiry for "${announcedInquiry.title}" (${announcedInquiry.announcementTag}, ${announcedInquiry.priceText}). `
      );
      setConfirmedOrder(null);
      setFormError('');
    }
  }, [announcedInquiry, activeProducts]);

  const currentProduct = useMemo(
    () => activeProducts.find((p) => p.id === productId) || activeProducts[0],
    [activeProducts, productId]
  );

  const isPhotoBouquet = Boolean(
    currentProduct &&
      (currentProduct.id === 'new-launch-photo-bouquet' ||
        currentProduct.category === 'New Launch' ||
        currentProduct.title.toLowerCase().includes('photo bouquet'))
  );

  const simpleProducts = useMemo(
    () => activeProducts.filter((p) => p.category === 'Simple'),
    [activeProducts]
  );
  const premiumProducts = useMemo(
    () => activeProducts.filter((p) => p.category === 'Premium'),
    [activeProducts]
  );
  const newLaunchProducts = useMemo(
    () => activeProducts.filter((p) => p.category === 'New Launch'),
    [activeProducts]
  );

  const estimatedTotal = useMemo(() => {
    if (
      !currentProduct ||
      currentProduct.priceOnRequest ||
      currentProduct.price === null
    ) {
      return null;
    }
    return currentProduct.price * quantity;
  }, [currentProduct, quantity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!currentProduct) {
      setFormError('Please select a bouquet from the collection.');
      return;
    }
    if (!customerName.trim()) {
      setFormError('Please enter your name so we can address your order.');
      return;
    }
    const cleanDigits = contactNumber.replace(/\D/g, '');
    if (cleanDigits.length < 8) {
      setFormError(
        'Please enter a valid phone or WhatsApp number (at least 8 digits).'
      );
      return;
    }
    if (fulfilmentType === 'delivery' && !deliveryAddress.trim()) {
      setFormError(
        'Please enter your delivery area or address so we can confirm delivery charges.'
      );
      return;
    }

    const order = submitOrder({
      customerName: customerName.trim(),
      contactNumber: contactNumber.trim(),
      productId: currentProduct.id,
      productTitle: currentProduct.title,
      packagingType: currentProduct.packagingType,
      roseCount: currentProduct.roseCount,
      photoCount: isPhotoBouquet ? photoCount : null,
      quantity,
      unitPrice: currentProduct.price,
      priceOnRequest: currentProduct.priceOnRequest,
      estimatedTotal,
      ribbonColour,
      wrapPreference,
      fulfilmentType,
      deliveryAddress: deliveryAddress.trim(),
      preferredDate,
      messageCardText: messageCardText.trim(),
      specialNotes: specialNotes.trim(),
    });

    setConfirmedOrder(order);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const confirmedWhatsAppUrl = confirmedOrder
    ? buildWhatsAppUrl(
        settings.whatsappNumber,
        formatOrderWhatsAppMessage(confirmedOrder)
      )
    : null;

  return (
    <section
      id="order"
      className="py-16 sm:py-20 bg-[#EEF4E7] border-b border-[#233E33]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-medium text-[#9E4D5D] mb-2">
            Bespoke Order Request
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold text-[#233E33] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Customise Your Bouquet
          </h2>
          <p className="text-sm sm:text-base text-[#4E5A4F] mt-2.5 max-w-2xl leading-relaxed">
            Pick your rose count, ribbon shade, and wrapping style below. You
            will receive an instant Order ID and a pre-filled WhatsApp summary
            to confirm your booking directly.
          </p>
        </div>

        {confirmedOrder ? (
          <div className="bg-[#F6FAF1] border border-[#233E33]/18 rounded-2xl p-6 sm:p-10 boutique-shadow max-w-3xl">
            <p className="text-xs font-semibold text-[#9E4D5D] mb-2">
              Order Inquiry Recorded
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#233E33]">
              Thank you, {confirmedOrder.customerName}
            </h3>
            <p className="text-sm text-[#4E5A4F] mt-2 leading-relaxed">
              Your handmade bouquet request has been saved. Keep your Order ID
              to track crafting progress, and send the summary on WhatsApp to
              confirm delivery charges and 50% advance payment.
            </p>

            <div className="mt-6 p-5 rounded-xl bg-[#EEF4E7] border border-[#233E33]/14 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#4E5A4F]">Your Unique Order ID</p>
                <p className="font-mono-tabular text-2xl font-bold text-[#233E33] mt-0.5">
                  {confirmedOrder.orderCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyCode(confirmedOrder.orderCode)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#233E33] bg-[#F6FAF1] border border-[#233E33]/25 rounded-lg hover:bg-[#E4EDDA] transition-colors cursor-pointer min-h-[40px]"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy ID
                  </>
                )}
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-[#233E33]/12 pt-6">
              <div>
                <dt className="text-xs text-[#4E5A4F]">Bouquet</dt>
                <dd className="font-semibold text-[#233E33] mt-0.5">
                  {confirmedOrder.productTitle} × {confirmedOrder.quantity}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5A4F]">Estimated Subtotal</dt>
                <dd className="font-semibold text-[#233E33] mt-0.5 tabular-nums">
                  {confirmedOrder.priceOnRequest ||
                  confirmedOrder.estimatedTotal === null
                    ? 'Price on Request'
                    : formatINR(confirmedOrder.estimatedTotal)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5A4F]">Ribbon &amp; Wrap</dt>
                <dd className="text-[#242B24] mt-0.5">
                  {confirmedOrder.ribbonColour} · {confirmedOrder.wrapPreference}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5A4F]">Fulfilment</dt>
                <dd className="text-[#242B24] mt-0.5">
                  {confirmedOrder.fulfilmentType === 'delivery'
                    ? `Delivery — ${confirmedOrder.deliveryAddress}`
                    : 'Self-Pickup'}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {confirmedWhatsAppUrl && (
                <a
                  href={confirmedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp
                </a>
              )}

              <button
                type="button"
                onClick={() =>
                  onTrackOrder(
                    confirmedOrder.orderCode,
                    confirmedOrder.contactNumber
                  )
                }
                className="px-5 py-3 text-sm font-semibold text-[#233E33] border border-[#233E33]/30 bg-[#EEF4E7] rounded-lg hover:bg-[#DCE7D0] transition-colors cursor-pointer min-h-[44px]"
              >
                Track This Order
              </button>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  setSpecialNotes('');
                  setMessageCardText('');
                }}
                className="px-4 py-3 text-sm font-medium text-[#4E5A4F] hover:text-[#233E33] underline underline-offset-4 cursor-pointer min-h-[44px]"
              >
                Place Another Order
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left 7 columns: Customisation inputs */}
            <div className="lg:col-span-7 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 sm:p-8 boutique-shadow space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="order-product"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Select Bouquet
                  </label>
                  <select
                    id="order-product"
                    value={productId}
                    onChange={(e) => setProductId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  >
                    {simpleProducts.length > 0 && (
                      <optgroup label="Simple Packaging">
                        {simpleProducts.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}{' '}
                            {p.price !== null ? `— ${formatINR(p.price)}` : ''}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {premiumProducts.length > 0 && (
                      <optgroup label="Premium Packaging (Korean Wrap & Gypsophila)">
                        {premiumProducts.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}{' '}
                            {p.price !== null ? `— ${formatINR(p.price)}` : ''}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {newLaunchProducts.length > 0 && (
                      <optgroup label="New Launch & Custom Photo Bouquets">
                        {newLaunchProducts.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} — Price on Request
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <span className="block text-xs font-semibold text-[#233E33] mb-1.5">
                    Quantity
                  </span>
                  <div className="flex items-center justify-between bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg px-2 min-h-[44px]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 flex items-center justify-center rounded-md text-[#233E33] hover:bg-[#DCE7D0] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono-tabular text-sm font-semibold text-[#233E33]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      className="w-9 h-9 flex items-center justify-center rounded-md text-[#233E33] hover:bg-[#DCE7D0] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {isPhotoBouquet && (
                <div className="p-4 rounded-xl bg-[#EEF4E7] border border-[#233E33]/14 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="order-photo-count"
                      className="text-xs font-semibold text-[#233E33]"
                    >
                      Number of Printed Photos
                    </label>
                    <span className="text-xs text-[#9E4D5D] font-medium">
                      Priced according to demand
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {PHOTO_COUNT_PRESETS.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPhotoCount(num)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums min-h-[38px] ${
                          photoCount === num
                            ? 'bg-[#233E33] text-[#EEF4E7] border-[#233E33]'
                            : 'bg-[#F6FAF1] text-[#242B24] border-[#233E33]/20 hover:bg-[#E4EDDA]'
                        }`}
                      >
                        {num} photos
                      </button>
                    ))}
                    <input
                      id="order-photo-count"
                      type="number"
                      min={1}
                      max={50}
                      value={photoCount}
                      onChange={(e) =>
                        setPhotoCount(
                          Math.max(1, Math.min(50, Number(e.target.value) || 1))
                        )
                      }
                      aria-label="Custom number of photos"
                      className="w-20 px-3 py-2 text-xs font-mono-tabular bg-[#F6FAF1] border border-[#233E33]/25 rounded-lg text-[#233E33] min-h-[38px]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="order-ribbon-colour"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Rose Ribbon Shade
                  </label>
                  <select
                    id="order-ribbon-colour"
                    value={ribbonColour}
                    onChange={(e) => setRibbonColour(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  >
                    {RIBBON_COLOURS.map((colour) => (
                      <option key={colour} value={colour}>
                        {colour}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="order-wrap-style"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Wrapping Paper Style
                  </label>
                  <select
                    id="order-wrap-style"
                    value={wrapPreference}
                    onChange={(e) => setWrapPreference(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  >
                    {WRAP_PREFERENCES.map((wrap) => (
                      <option key={wrap} value={wrap}>
                        {wrap}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-[#233E33]/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="order-customer-name"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-contact"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="order-contact"
                    type="tel"
                    required
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-semibold text-[#233E33] mb-1.5">
                    Fulfilment Method
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#EEF4E7] rounded-lg border border-[#233E33]/20">
                    <button
                      type="button"
                      onClick={() => setFulfilmentType('delivery')}
                      className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[36px] ${
                        fulfilmentType === 'delivery'
                          ? 'bg-[#233E33] text-[#EEF4E7]'
                          : 'text-[#242B24] hover:bg-[#E4EDDA]'
                      }`}
                    >
                      Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfilmentType('pickup')}
                      className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer min-h-[36px] ${
                        fulfilmentType === 'pickup'
                          ? 'bg-[#233E33] text-[#EEF4E7]'
                          : 'text-[#242B24] hover:bg-[#E4EDDA]'
                      }`}
                    >
                      Self-Pickup
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-date"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="order-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono-tabular bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  />
                </div>
              </div>

              {fulfilmentType === 'delivery' && (
                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-semibold text-[#233E33] mb-1.5"
                  >
                    Delivery Area / Full Address
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Area, city, and pincode (delivery charge depends on location)"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="order-card-note"
                  className="block text-xs font-semibold text-[#233E33] mb-1.5"
                >
                  Optional Gift Note Message
                </label>
                <input
                  id="order-card-note"
                  type="text"
                  maxLength={180}
                  value={messageCardText}
                  onChange={(e) => setMessageCardText(e.target.value)}
                  placeholder="Write a short note to include with your bouquet..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24] min-h-[44px]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold text-[#233E33] mb-1.5"
                >
                  Custom Colour Mix or Special Instructions
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  maxLength={500}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="Share exact ribbon colour splits, occasion date, or Polaroid caption ideas..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#EEF4E7] border border-[#233E33]/25 rounded-lg text-[#242B24]"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-[#9E2A3B] bg-[#FBECEF] border border-[#9E2A3B]/20 rounded-lg px-3.5 py-2.5"
                >
                  {formError}
                </p>
              )}
            </div>

            {/* Right 5 columns: Sticky Summary & Submit */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 sm:p-8 boutique-shadow space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#9E4D5D] mb-1">
                  Order Summary
                </p>
                <h3 className="font-display text-2xl font-bold text-[#233E33]">
                  {currentProduct?.title || 'Select a Bouquet'}
                </h3>
                <p className="text-xs text-[#4E5A4F] mt-1">
                  {currentProduct?.packagingType}
                  {currentProduct?.roseCount
                    ? ` · ${currentProduct.roseCount} ${
                        currentProduct.roseCount === 1 ? 'Rose' : 'Roses'
                      }`
                    : ''}
                  {isPhotoBouquet ? ` · ${photoCount} Photos` : ''}
                </p>
              </div>

              <dl className="space-y-3 text-sm pt-4 border-t border-[#233E33]/12">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4E5A4F]">Ribbon Shade</dt>
                  <dd className="font-medium text-[#242B24] text-right">
                    {ribbonColour}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4E5A4F]">Wrap Style</dt>
                  <dd className="font-medium text-[#242B24] text-right">
                    {wrapPreference}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4E5A4F]">Quantity</dt>
                  <dd className="font-mono-tabular font-semibold text-[#233E33]">
                    {quantity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#4E5A4F]">Business Card</dt>
                  <dd className="font-medium text-[#233E33]">Included (1)</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-[#233E33]/12 space-y-2">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#233E33]">
                    Estimated Subtotal
                  </span>
                  <span className="font-display text-3xl font-bold text-[#233E33] tabular-nums">
                    {estimatedTotal !== null
                      ? formatINR(estimatedTotal)
                      : 'Price on Request'}
                  </span>
                </div>

                {estimatedTotal !== null && (
                  <div className="flex items-center justify-between text-xs text-[#4E5A4F] tabular-nums">
                    <span>50% advance to start crafting</span>
                    <span className="font-semibold text-[#233E33]">
                      {formatINR(Math.ceil(estimatedTotal / 2))}
                    </span>
                  </div>
                )}

                <p className="text-xs text-[#4E5A4F] leading-relaxed pt-1">
                  {settings.deliveryNote}
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors cursor-pointer min-h-[46px]"
              >
                Place Order Inquiry
              </button>

              <p className="text-xs text-[#4E5A4F] leading-relaxed">
                By submitting, you agree to our payment policy: 50% advance
                after order confirmation and 50% upon receiving your order.
              </p>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
