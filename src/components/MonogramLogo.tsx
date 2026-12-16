interface MonogramLogoProps {
  size?: 'md' | 'sm';
  showCrownPeak?: boolean;
}

export function MonogramLogo({size = 'md', showCrownPeak = true}: MonogramLogoProps) {
  const iconSizeClass = size === 'md' ? 'w-9 h-9' : 'w-8 h-8';

  return (
    <div className="flex items-center gap-gutter-sm shrink-0">
      <svg className={`${iconSizeClass} text-primary shrink-0`} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        <path
          d="M13 27L20 11L27 27"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15.5 22H24.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        {showCrownPeak && (
          <path
            d="M17 9L20 6.5L23 9"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <div className="flex flex-col">
        <span className="font-headline text-title-lg text-primary tracking-widest uppercase leading-none whitespace-nowrap">
          RANIA KHAN
        </span>
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest mt-1 whitespace-nowrap">
          Signature Salon
        </span>
      </div>
    </div>
  );
}
