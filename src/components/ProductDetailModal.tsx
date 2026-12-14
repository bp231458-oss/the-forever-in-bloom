import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  formatINR,
  PHOTO_COUNT_PRESETS,
} from '../data/defaults';
import type { Product } from '../types/store';
import { BouquetImage } from './BouquetImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOrderProduct: (product: Product, photoCount: number | null) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onOrderProduct,
}: ProductDetailModalProps) {
  const { settings } = useStore();
  const [photoCount, setPhotoCount] = useState(5);

  useEffect(() => {
    setPhotoCount(5);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isPhotoBouquet =
    product.id === 'new-launch-photo-bouquet' ||
    product.category === 'New Launch' ||
    product.title.toLowerCase().includes('photo bouquet');

  const priceDisplay =
    product.priceOnRequest || product.price === null
      ? 'Price on Request'
      : formatINR(product.price);

  const inquiryText = `Hello The Forever in Bloom! I would like to inquire about "${product.title}" (${product.packagingType}${
    product.roseCount
      ? `, ${product.roseCount} ${product.roseCount === 1 ? 'Rose' : 'Roses'}`
      : ''
  }${
    isPhotoBouquet ? `, ${photoCount} photos (priced according to demand)` : ''
  }) — ${priceDisplay}.`;

  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, inquiryText);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#242B24]/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      onClick={onClose}
    >
      <div
        className="bg-[#F6FAF1] border border-[#233E33]/18 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`md:col-span-6 relative ${
            product.imageFit === 'contain' ? 'bg-[#C7BDD9]' : 'bg-[#E4EDDA]'
          }`}
        >
          <BouquetImage
            src={product.imageUrl}
            alt={`${product.title} — ${product.packagingType}`}
            containerClassName={`aspect-[4/5] md:h-full md:aspect-auto ${
              product.imageFit === 'contain' ? 'bg-[#C7BDD9]' : ''
            }`}
            className={`w-full h-full ${
              product.imageFit === 'contain' ? 'object-contain' : 'object-cover'
            }`}
            fallbackTitle={product.title}
            fallbackSubtitle={product.packagingType}
          />
          <button
            type="button"
            onClick={onClose}
            className="md:hidden absolute top-3 right-3 w-10 h-10 rounded-full bg-[#F6FAF1] text-[#233E33] flex items-center justify-center shadow cursor-pointer"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#F6FAF1]">
          <div>
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-semibold text-[#9E4D5D]">
                {product.category === 'New Launch' ? 'New Launch · ' : ''}
                {product.packagingType}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="hidden md:inline-flex w-9 h-9 rounded-full text-[#242B24] hover:bg-[#E4EDDA] items-center justify-center cursor-pointer shrink-0"
                aria-label="Close product details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-display text-3xl font-bold text-[#233E33] mt-1.5 leading-tight">
              {product.title}
            </h3>

            {product.roseCount !== null && (
              <p className="text-sm text-[#4E5A4F] mt-1 tabular-nums">
                Rose Count:{' '}
                <span className="font-semibold text-[#242B24]">
                  {product.roseCount}{' '}
                  {product.roseCount === 1 ? 'Rose' : 'Roses'}
                </span>
              </p>
            )}

            <p className="font-display text-3xl font-bold text-[#233E33] tabular-nums mt-4">
              {priceDisplay}
            </p>

            {isPhotoBouquet && (
              <p className="text-xs font-medium text-[#9E4D5D] mt-1">
                Priced according to demand and number of printed photos selected.
              </p>
            )}

            <p className="text-sm text-[#242B24] leading-relaxed mt-4">
              {product.description}
            </p>

            {isPhotoBouquet && (
              <div className="mt-5 p-4 rounded-xl bg-[#EEF4E7] border border-[#233E33]/14 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="modal-photo-count"
                    className="text-xs font-semibold text-[#233E33]"
                  >
                    Number of Photos
                  </label>
                  <span className="text-xs text-[#4E5A4F] tabular-nums">
                    {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {PHOTO_COUNT_PRESETS.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPhotoCount(num)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums min-h-[36px] ${
                        photoCount === num
                          ? 'bg-[#233E33] text-[#EEF4E7] border-[#233E33]'
                          : 'bg-[#F6FAF1] text-[#242B24] border-[#233E33]/20 hover:bg-[#E4EDDA]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                  <input
                    id="modal-photo-count"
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
                    className="w-16 px-2.5 py-1.5 text-xs font-mono-tabular bg-[#F6FAF1] border border-[#233E33]/25 rounded-lg text-[#233E33] min-h-[36px]"
                  />
                </div>
              </div>
            )}

            <ul className="mt-5 pt-4 border-t border-[#233E33]/12 text-xs text-[#4E5A4F] space-y-1.5">
              <li>Includes one The Forever in Bloom business card.</li>
              <li>Custom ribbon and wrapping colours available on request.</li>
              <li>Delivery charge depends on your delivery location.</li>
              <li>
                Payment policy: 50% advance on order confirmation and 50% upon
                receiving your order.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                const count = isPhotoBouquet ? photoCount : null;
                onClose();
                onOrderProduct(product, count);
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors cursor-pointer min-h-[44px]"
            >
              Customise Your Bouquet
            </button>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 text-sm font-semibold text-[#233E33] border border-[#233E33]/30 bg-[#EEF4E7] rounded-lg hover:bg-[#DCE7D0] transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                Inquire on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
