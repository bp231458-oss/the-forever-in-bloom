import { useStore } from '../context/StoreContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenOwnerStudio: () => void;
}

export function Footer({ onNavigate, onOpenOwnerStudio }: FooterProps) {
  const { settings } = useStore();
  const instagramUrl = `https://www.instagram.com/${settings.instagramHandle.replace(/^@/, '')}/`;

  return (
    <footer className="bg-[#233E33] text-[#EEF4E7] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display italic text-3xl font-semibold text-[#EEF4E7]">
              The Forever in Bloom
            </p>
            <p className="text-xs text-[#DCE7D0] mt-1.5 tracking-wide">
              Made by Hand. Wrapped with Love. Remembered Forever.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#EEF4E7]"
          >
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="hover:text-[#DCE7D0] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => onNavigate('announcements')}
              className="hover:text-[#DCE7D0] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              New Creations
            </button>
            <button
              type="button"
              onClick={() => onNavigate('order')}
              className="hover:text-[#DCE7D0] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Custom Order
            </button>
            <button
              type="button"
              onClick={() => onNavigate('track-order')}
              className="hover:text-[#DCE7D0] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
            >
              Track Order
            </button>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DCE7D0] underline-offset-4 hover:underline whitespace-nowrap"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#EEF4E7]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#DCE7D0]">
          <p>
            © {new Date().getFullYear()} The Forever in Bloom. Handmade Satin
            Ribbon Bouquets &amp; Personalised Gifts.
          </p>
          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="text-left sm:text-right font-semibold text-[#EEF4E7] hover:text-[#DCE7D0] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Owner Studio
          </button>
        </div>
      </div>
    </footer>
  );
}
