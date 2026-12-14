import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/defaults';
import type { Product } from '../types/store';
import { BouquetImage } from './BouquetImage';

interface HeroSectionProps {
  onShopNow: () => void;
  onCustomiseGift: () => void;
  onViewDetails: (product: Product) => void;
}

const CRAFT_PILLARS = [
  {
    title: 'Hand-Folded Satin Roses',
    detail: 'Each petal is folded and stitched by hand so your bouquet stays vibrant for years.',
  },
  {
    title: 'Simple & Premium Wraps',
    detail: 'Choose clean gold-trimmed paper or multi-layered Korean pleated wrapping with gypsophila.',
  },
  {
    title: 'Personalised Photo Stems',
    detail: 'Pair everlasting roses with printed Polaroid snapshots and custom gift notes.',
  },
  {
    title: '50% Advance · 50% Delivery',
    detail: 'Simple two-part payment policy with location-based delivery confirmed directly with you.',
  },
];

export function HeroSection({
  onShopNow,
  onCustomiseGift,
  onViewDetails,
}: HeroSectionProps) {
  const { settings, products, gallery } = useStore();
  const heroImage =
    gallery.find((g) => g.isHero)?.imageUrl || settings.heroPhotoUrl;
  const featuredPicks = products
    .filter((p) => p.isActive && p.isFeatured)
    .slice(0, 3);

  return (
    <section
      id="top"
      className="bg-[#EEF4E7] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#233E33]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main 2-column balanced split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs font-medium tracking-wide text-[#9E4D5D] mb-3">
              Handmade Bouquets · Personalised Gifts · Lasting Memories
            </p>

            <h1
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#233E33] leading-[1.06] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Everlasting ribbon roses wrapped to keep forever.
            </h1>

            <p className="font-display italic text-xl sm:text-2xl text-[#9E4D5D] font-medium mb-5 leading-snug">
              Made by Hand. Wrapped with Love. Remembered Forever.
            </p>

            <p className="text-sm sm:text-base text-[#242B24] leading-relaxed mb-8 max-w-xl">
              Handcrafted satin ribbon rose bouquets, personalised Polaroid photo
              bouquets, and made-to-order keepsake gifts starting from{' '}
              <span className="font-semibold text-[#233E33] tabular-nums">₹99</span>.
              Every creation is tailored to your colours and includes one signature
              The Forever in Bloom business card.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onCustomiseGift}
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-[#233E33] border border-[#233E33]/30 bg-[#F6FAF1] rounded-lg hover:bg-[#E4EDDA] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
              >
                Customise a Bouquet
              </button>
            </div>

            {featuredPicks.length > 0 && (
              <div className="mt-10 pt-6 border-t border-[#233E33]/12">
                <p className="text-xs font-medium text-[#4E5A4F] mb-3">
                  Popular starting pieces
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {featuredPicks.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onViewDetails(item)}
                      className="text-left p-3 rounded-xl bg-[#F6FAF1] border border-[#233E33]/12 hover:border-[#233E33]/35 transition-colors cursor-pointer group"
                    >
                      <p className="text-xs font-semibold text-[#233E33] group-hover:text-[#9E4D5D] transition-colors truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#4E5A4F] mt-1 tabular-nums">
                        {item.priceOnRequest || item.price === null
                          ? 'Price on Request'
                          : formatINR(item.price)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#233E33]/14 boutique-shadow bg-[#F6FAF1] flex flex-col">
              <BouquetImage
                src={heroImage}
                alt="Handcrafted sky blue and royal blue satin ribbon roses wrapped in yellow gingham and black gold-bordered paper"
                containerClassName="aspect-[4/4] sm:aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[480px] bg-[#161916]"
                className="w-full h-full object-contain"
                fallbackTitle="The Forever in Bloom"
                fallbackSubtitle="Handcrafted Satin Ribbon Rose Bouquets"
              />
              <div className="px-6 py-4 bg-[#F6FAF1] border-t border-[#233E33]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4E5A4F]">
                <span className="font-medium text-[#233E33]">
                  Signature Blue &amp; Gingham Ribbon Rose Bouquet
                </span>
                <span>Hand-folded to order · Custom shades available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column craft guarantee strip below hero split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#233E33]/12">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-1.5">
              <h2 className="font-display text-xl font-bold text-[#233E33]">
                {pillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4E5A4F] leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
