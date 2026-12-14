import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOrderNow: () => void;
}

const NAV_ITEMS = [
  { id: 'shop', label: 'Collection' },
  { id: 'announcements', label: 'New Creations' },
  { id: 'order', label: 'Custom Order' },
  { id: 'track-order', label: 'Track Order' },
  { id: 'gallery', label: 'Gallery' },
];

export function Navbar({ onNavigate, onOrderNow }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EEF4E7]/95 backdrop-blur-sm border-b border-[#233E33]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLink('top');
          }}
          className="font-display italic text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#233E33] whitespace-nowrap shrink-0"
        >
          The Forever in Bloom
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#242B24]"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLink(item.id)}
              className="hover:text-[#233E33] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOrderNow();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Order Bouquet
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#233E33] hover:bg-[#DCE7D0] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#F6FAF1] border-t border-[#233E33]/12 px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="text-left px-3 py-2.5 text-sm font-medium text-[#242B24] hover:bg-[#E4EDDA] rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOrderNow();
              }}
              className="mt-2 w-full py-3 px-4 text-sm font-semibold text-[#EEF4E7] bg-[#233E33] rounded-lg hover:bg-[#192F26] transition-colors cursor-pointer min-h-[44px]"
            >
              Order Bouquet
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
