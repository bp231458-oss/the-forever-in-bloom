import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { CustomerReview, GalleryItem } from '../types/store';
import { BouquetImage } from './BouquetImage';

export function GalleryReviewsSection() {
  const { gallery, reviews, settings } = useStore();
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [lightboxReview, setLightboxReview] = useState<CustomerReview | null>(
    null
  );

  const approvedReviews = reviews.filter((r) => r.approved);

  useEffect(() => {
    if (!lightboxItem && !lightboxReview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setLightboxReview(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, lightboxReview]);

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 bg-[#EEF4E7] border-b border-[#233E33]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Handcrafted Bouquet Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#9E4D5D] mb-2">
                Handcrafted Showcase
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-[#233E33]"
                style={{ textWrap: 'balance' }}
              >
                Bouquet Gallery
              </h2>
              <p className="text-sm sm:text-base text-[#4E5A4F] mt-2 max-w-2xl leading-relaxed">
                Explore satin ribbon shades, pleated Korean paper folds, and
                bespoke keepsake wraps created by The Forever in Bloom.
              </p>
            </div>

            <a
              href={`https://www.instagram.com/${settings.instagramHandle.replace(/^@/, '')}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#233E33] hover:text-[#9E4D5D] underline underline-offset-4 whitespace-nowrap self-start sm:self-auto"
            >
              Follow {settings.instagramHandle}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl overflow-hidden boutique-shadow transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col"
              >
                <BouquetImage
                  src={item.imageUrl}
                  alt={item.title}
                  containerClassName={`aspect-[4/5] ${
                    item.isHero ? 'bg-[#161916]' : ''
                  }`}
                  className={`w-full h-full ${
                    item.isHero ? 'object-contain' : 'object-cover'
                  } transition-transform duration-300 group-hover:scale-[1.02]`}
                  fallbackTitle={item.title}
                  fallbackSubtitle={item.category}
                />
                <div className="p-5 flex-1">
                  <p className="text-xs font-medium text-[#9E4D5D] mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#233E33] leading-snug">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-xs sm:text-sm text-[#4E5A4F] mt-1.5 line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Verified Customer Reviews */}
        <div className="pt-14 border-t border-[#233E33]/12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#9E4D5D] mb-2">
                Kind Words
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#233E33]"
                style={{ textWrap: 'balance' }}
              >
                Verified Customer Reviews
              </h2>
              <p className="text-sm text-[#4E5A4F] mt-2 max-w-2xl leading-relaxed">
                Genuine messages shared by our customers on Instagram and
                WhatsApp. All personal handles, profile photos, and phone
                numbers are hidden for customer privacy.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#233E33] shrink-0">
              <ShieldCheck
                className="w-4 h-4 text-[#9E4D5D]"
                aria-hidden="true"
              />
              <span>Personal IDs &amp; numbers hidden</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedReviews.map((review) => (
              <article
                key={review.id}
                className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl overflow-hidden flex flex-col justify-between boutique-shadow"
              >
                {review.screenshotUrl && (
                  <button
                    type="button"
                    onClick={() => setLightboxReview(review)}
                    className="w-full bg-[#191B1E] p-3 flex items-center justify-center cursor-pointer group border-b border-[#233E33]/12"
                    aria-label={`View larger ${review.customerName} review screenshot`}
                  >
                    <img
                      src={review.screenshotUrl}
                      alt={`Verified customer review from ${review.customerName}`}
                      referrerPolicy="no-referrer"
                      className="w-full max-h-64 object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </button>
                )}

                <blockquote className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm sm:text-base text-[#242B24] leading-relaxed italic">
                    “{review.quote}”
                  </p>

                  <footer className="pt-3 border-t border-[#233E33]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4E5A4F]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#233E33]">
                        {review.customerName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{review.occasion}</span>
                    </div>
                    {review.screenshotUrl ? (
                      <button
                        type="button"
                        onClick={() => setLightboxReview(review)}
                        className="font-semibold text-[#9E4D5D] hover:text-[#233E33] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        Enlarge
                      </button>
                    ) : (
                      <span className="font-semibold text-[#9E4D5D]">
                        {review.platform}
                      </span>
                    )}
                  </footer>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#242B24]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#F6FAF1] border border-[#233E33]/18 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#E4EDDA]">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#F6FAF1] text-[#233E33] flex items-center justify-center shadow hover:bg-[#E4EDDA] cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-[#9E4D5D]">
                {lightboxItem.category}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#233E33] mt-1">
                {lightboxItem.title}
              </h3>
              {lightboxItem.caption && (
                <p className="text-sm text-[#4E5A4F] mt-1.5 leading-relaxed">
                  {lightboxItem.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Review Screenshot Lightbox Modal */}
      {lightboxReview && (
        <div
          className="fixed inset-0 z-50 bg-[#242B24]/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxReview.customerName}
          onClick={() => setLightboxReview(null)}
        >
          <div
            className="bg-[#F6FAF1] border border-[#233E33]/18 rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#191B1E] p-4">
              {lightboxReview.screenshotUrl && (
                <img
                  src={lightboxReview.screenshotUrl}
                  alt={lightboxReview.customerName}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain"
                />
              )}
              <button
                type="button"
                onClick={() => setLightboxReview(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#F6FAF1] text-[#233E33] flex items-center justify-center shadow hover:bg-[#E4EDDA] cursor-pointer"
                aria-label="Close review preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#9E4D5D]">
                {lightboxReview.customerName} · {lightboxReview.occasion}
              </p>
              <p className="text-sm text-[#242B24] mt-2 italic leading-relaxed">
                “{lightboxReview.quote}”
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
