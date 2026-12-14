import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/defaults';
import type { Product, ProductCategory } from '../types/store';
import { BouquetImage } from './BouquetImage';

interface ShopSectionProps {
  onSelectProduct: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

type FilterOption = 'All' | ProductCategory;

const FILTER_TABS: { value: FilterOption; label: string }[] = [
  { value: 'All', label: 'All Bouquets' },
  { value: 'Simple', label: 'Simple Packaging' },
  { value: 'Premium', label: 'Premium Packaging' },
  { value: 'New Launch', label: 'Photo Bouquets' },
];

const ROSE_COUNTS = [1, 3, 5, 7, 10, 15, 20, 30, 50];

export function ShopSection({
  onSelectProduct,
  onViewDetails,
}: ShopSectionProps) {
  const { products } = useStore();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [showAllSimplePremium, setShowAllSimplePremium] = useState(false);

  const activeProducts = useMemo(
    () =>
      products
        .filter((p) => p.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [products]
  );

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') {
      if (showAllSimplePremium) return activeProducts;
      // Curated balanced showcase when viewing "All" (includes all 5 real product photos + studio pieces)
      const featuredIds = new Set([
        'simple-1-rose',
        'simple-3-roses',
        'simple-5-roses',
        'simple-7-roses',
        'premium-1-rose',
        'premium-3-roses',
        'premium-5-roses',
        'premium-10-roses',
        'new-launch-photo-bouquet',
      ]);
      const curated = activeProducts.filter(
        (p) => featuredIds.has(p.id) || p.isFeatured
      );
      return curated.length > 0 ? curated : activeProducts.slice(0, 9);
    }
    return activeProducts.filter((p) => p.category === activeFilter);
  }, [activeProducts, activeFilter, showAllSimplePremium]);

  return (
    <section
      id="shop"
      className="py-16 sm:py-20 bg-[#EEF4E7] border-b border-[#233E33]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#9E4D5D] mb-2">
              Handcrafted Collection
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold text-[#233E33] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Ribbon Rose &amp; Photo Bouquets
            </h2>
            <p className="text-sm sm:text-base text-[#4E5A4F] mt-2.5 max-w-2xl leading-relaxed">
              Choose between clean gold-trimmed Simple Packaging, lush Korean
              pleated Premium Packaging with baby’s breath, or a bespoke
              Personalised Photo Bouquet.
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter bouquet collection"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E4EDDA] rounded-xl border border-[#233E33]/12 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isSelected
                      ? 'bg-[#233E33] text-[#EEF4E7]'
                      : 'text-[#242B24] hover:text-[#233E33] hover:bg-[#F6FAF1]/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl overflow-hidden flex flex-col boutique-shadow transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="block w-full text-left cursor-pointer focus-visible:outline-none"
                aria-label={`View details for ${product.title}`}
              >
                <BouquetImage
                  src={product.imageUrl}
                  alt={`${product.title} — ${product.packagingType}`}
                  containerClassName={`aspect-[4/5] ${
                    product.imageFit === 'contain' ? 'bg-[#C7BDD9]' : ''
                  }`}
                  className={`w-full h-full ${
                    product.imageFit === 'contain'
                      ? 'object-contain'
                      : 'object-cover'
                  } transition-transform duration-300 group-hover:scale-[1.02]`}
                  fallbackTitle={product.title}
                  fallbackSubtitle={product.packagingType}
                />
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4E5A4F] mb-1.5">
                    {product.category === 'New Launch' && (
                      <>
                        <span className="font-semibold text-[#9E4D5D]">
                          New Launch
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{product.packagingType}</span>
                    {product.roseCount !== null && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {product.roseCount}{' '}
                          {product.roseCount === 1 ? 'Rose' : 'Roses'}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#233E33] leading-snug mb-2">
                    {product.title}
                  </h3>

                  <p className="text-sm text-[#4E5A4F] leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#233E33]/10 space-y-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs text-[#4E5A4F]">
                      {product.priceOnRequest || product.price === null
                        ? 'Pricing'
                        : 'Price'}
                    </span>
                    <span className="font-display text-2xl font-bold text-[#233E33] tabular-nums">
                      {product.priceOnRequest || product.price === null
                        ? 'Price on Request'
                        : formatINR(product.price)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onViewDetails(product)}
                      className="px-3.5 py-2.5 text-xs font-semibold text-[#233E33] border border-[#233E33]/30 bg-[#EEF4E7] rounded-lg hover:bg-[#DCE7D0] transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="px-3.5 py-2.5 text-xs font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors whitespace-nowrap cursor-pointer min-h-[42px]"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {activeFilter === 'All' && activeProducts.length > filteredProducts.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllSimplePremium(true)}
              className="px-6 py-2.5 text-xs font-semibold text-[#233E33] border border-[#233E33]/30 bg-[#F6FAF1] rounded-lg hover:bg-[#E4EDDA] transition-colors cursor-pointer min-h-[42px]"
            >
              Show All {activeProducts.length} Bouquet Sizes
            </button>
          </div>
        )}

        {/* Complete Simple & Premium Rose-Count Price Menu */}
        <div className="mt-16 bg-[#F6FAF1] border border-[#233E33]/14 rounded-2xl p-6 sm:p-8 boutique-shadow">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#233E33]">
                Simple &amp; Premium Price Menu
              </h3>
              <p className="text-xs sm:text-sm text-[#4E5A4F] mt-1">
                Compare rose counts across Simple and Premium Korean packaging.
                Select any price to start your custom order.
              </p>
            </div>
            <span className="text-xs font-semibold text-[#9E4D5D] whitespace-nowrap">
              Includes 1 The Forever in Bloom business card
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#233E33]/15 text-xs text-[#4E5A4F]">
                  <th className="py-3 pr-4 font-semibold">Rose Count</th>
                  <th className="py-3 px-4 font-semibold">Simple Packaging</th>
                  <th className="py-3 pl-4 font-semibold">Premium Packaging</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#233E33]/10 tabular-nums">
                {ROSE_COUNTS.map((count) => {
                  const simple = activeProducts.find(
                    (p) => p.category === 'Simple' && p.roseCount === count
                  );
                  const premium = activeProducts.find(
                    (p) => p.category === 'Premium' && p.roseCount === count
                  );
                  return (
                    <tr
                      key={count}
                      className="hover:bg-[#E4EDDA]/60 transition-colors"
                    >
                      <td className="py-3 pr-4 font-semibold text-[#242B24] whitespace-nowrap">
                        {count} {count === 1 ? 'Rose' : 'Roses'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {simple && simple.price !== null ? (
                          <button
                            type="button"
                            onClick={() => onSelectProduct(simple)}
                            className="font-display text-lg font-bold text-[#233E33] hover:text-[#9E4D5D] underline-offset-4 hover:underline cursor-pointer"
                            title={`Order ${simple.title}`}
                          >
                            {formatINR(simple.price)}
                          </button>
                        ) : (
                          <span className="text-[#4E5A4F]">Price on Request</span>
                        )}
                      </td>
                      <td className="py-3 pl-4 whitespace-nowrap">
                        {premium && premium.price !== null ? (
                          <button
                            type="button"
                            onClick={() => onSelectProduct(premium)}
                            className="font-display text-lg font-bold text-[#233E33] hover:text-[#9E4D5D] underline-offset-4 hover:underline cursor-pointer"
                            title={`Order ${premium.title}`}
                          >
                            {formatINR(premium.price)}
                          </button>
                        ) : (
                          <span className="text-[#4E5A4F]">Price on Request</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-6 border-t border-[#233E33]/12 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#4E5A4F]">
            <div>
              <p className="font-semibold text-[#233E33] mb-1">
                Delivery Charges
              </p>
              <p className="leading-relaxed">
                Delivery charge is calculated according to your delivery
                location and confirmed directly with you after reviewing your
                order inquiry.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#233E33] mb-1">
                Payment Policy (Terms &amp; Conditions)
              </p>
              <p className="leading-relaxed">
                Half payment (50%) is completed after placing your order to
                begin handcrafting, and the remaining 50% is payable upon
                receiving your bouquet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
