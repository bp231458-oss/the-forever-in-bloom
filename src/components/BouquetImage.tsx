import { useState } from 'react';

interface BouquetImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function BouquetImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'aspect-[4/5]',
  fallbackTitle = 'The Forever in Bloom',
  fallbackSubtitle = 'Handcrafted satin ribbon rose bouquet',
}: BouquetImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${containerClassName} bg-gradient-to-br from-[#E4EDDA] via-[#EEF4E7] to-[#DCE7D0] flex flex-col items-center justify-center text-center p-6 select-none`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 text-[#9E4D5D] mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M32 54V28" strokeLinecap="round" />
          <path d="M32 38C25 38 20 33 20 26C26 26 30 30 32 35" strokeLinecap="round" />
          <path d="M32 42C39 42 44 37 44 30C38 30 34 34 32 39" strokeLinecap="round" />
          <circle cx="32" cy="19" r="9" />
          <path d="M27 19C27 16 29.5 14 32 14C34.5 14 37 16 37 19C37 22 34.5 24 32 24C29.5 24 27 22 27 19Z" />
        </svg>
        <p className="font-display text-xl font-semibold text-[#233E33] leading-snug">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#4E5A4F] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <div className={`${containerClassName} bg-[#E4EDDA] overflow-hidden`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
