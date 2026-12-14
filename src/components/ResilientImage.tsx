import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackLabel = 'ORÉE ATELIER',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`oree-video-fallback flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-60"
        >
          <path
            d="M19.5 4.5C13.5 4.8 8.2 7.8 5.6 13.4C4.9 14.9 4.5 16.5 4.5 18.2C6.2 18.2 7.8 17.8 9.3 17.1C14.9 14.5 18.2 9.8 19.5 4.5Z"
            stroke="#5E6B55"
            strokeWidth="1.2"
          />
          <path d="M4.5 19.5C7.6 16.4 11.4 12.6 15.8 8.6" stroke="#3B2F2A" strokeWidth="1.1" />
        </svg>
        <span className="font-display text-sm tracking-[0.2em] text-[#3B2F2A]/75">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
