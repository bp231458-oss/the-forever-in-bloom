import { useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Announcement } from '../types/store';
import { BouquetImage } from './BouquetImage';

interface AnnouncementsSectionProps {
  onInquireAnnouncement: (announcement: Announcement) => void;
}

export function AnnouncementsSection({
  onInquireAnnouncement,
}: AnnouncementsSectionProps) {
  const { announcements } = useStore();
  const activeAnnouncements = announcements
    .filter((a) => a.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const [selectedPhotos, setSelectedPhotos] = useState<Record<string, number>>({});

  if (activeAnnouncements.length === 0) return null;

  return (
    <section
      id="announcements"
      className="py-16 sm:py-20 bg-[#E4EDDA] border-b border-[#233E33]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-medium text-[#9E4D5D] mb-2">
            Product Announcements
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold text-[#233E33] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Introducing New Creations
          </h2>
          <p className="text-sm sm:text-base text-[#4E5A4F] mt-2.5 max-w-2xl leading-relaxed">
            Newly introduced designs, twin bouquet sets, and bespoke photo
            keepsake editions crafted to order.
          </p>
        </div>

        <div className="space-y-8">
          {activeAnnouncements.map((item) => {
            const activeIndex = Math.min(
              selectedPhotos[item.id] ?? 0,
              Math.max(0, item.photos.length - 1)
            );
            const currentPhoto = item.photos[activeIndex] ?? '';

            return (
              <article
                key={item.id}
                className="bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl overflow-hidden boutique-shadow grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-6 p-5 sm:p-6 bg-[#EEF4E7] flex flex-col gap-3">
                  <BouquetImage
                    src={currentPhoto}
                    alt={`${item.title} preview ${activeIndex + 1}`}
                    containerClassName="aspect-[4/3] rounded-xl overflow-hidden"
                    className="w-full h-full object-cover"
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.subtitle}
                  />

                  {item.photos.length > 1 && (
                    <div className="grid grid-cols-3 gap-2.5">
                      {item.photos.map((photo, idx) => (
                        <button
                          key={`${item.id}-photo-${idx}`}
                          type="button"
                          onClick={() =>
                            setSelectedPhotos((prev) => ({
                              ...prev,
                              [item.id]: idx,
                            }))
                          }
                          className={`rounded-lg overflow-hidden border-2 transition-colors cursor-pointer ${
                            idx === activeIndex
                              ? 'border-[#233E33]'
                              : 'border-transparent opacity-75 hover:opacity-100'
                          }`}
                          aria-label={`View photo ${idx + 1} for ${item.title}`}
                        >
                          <img
                            src={photo}
                            alt={`${item.title} thumbnail ${idx + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[4/3] object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4E5A4F] mb-2">
                      <span className="font-semibold text-[#9E4D5D]">
                        {item.announcementTag}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.launchDateNote}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#233E33]">
                        {item.priceText}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#233E33] leading-tight">
                      {item.title}
                    </h3>

                    <p className="font-display italic text-lg text-[#9E4D5D] mt-1.5">
                      {item.subtitle}
                    </p>

                    <p className="text-sm text-[#242B24] leading-relaxed mt-4">
                      {item.description}
                    </p>

                    {item.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2.5 text-sm text-[#242B24]">
                        {item.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#233E33] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#233E33]/12 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#4E5A4F]">
                      Custom shade combinations &amp; Polaroid stems made to order
                    </span>
                    <button
                      type="button"
                      onClick={() => onInquireAnnouncement(item)}
                      className="px-6 py-3 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
                    >
                      Inquire or Pre-Order
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
