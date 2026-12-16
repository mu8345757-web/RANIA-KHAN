import {useState} from 'react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackIcon?: string;
}

export function SalonImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Rania Khan Signature Salon',
  fallbackIcon = 'auto_awesome',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-high text-center p-4 ${className}`}
      >
        <span className="material-symbols-outlined text-primary text-headline-lg" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-display text-title-lg text-secondary tracking-wide">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
