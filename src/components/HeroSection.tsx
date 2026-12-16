import {HERO_IMAGE, SALON_INFO} from '../data/salonData';
import {SalonImage} from './SalonImage';

interface HeroSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function HeroSection({onOpenBooking}: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-lg z-10">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase tracking-wide text-balance">
            <span className="block text-on-surface">BEAUTY. LUXURY.</span>
            <span className="block text-primary mt-1">CONFIDENCE.</span>
          </h1>

          <div className="flex items-center gap-gutter-md w-full max-w-lg justify-center lg:justify-start">
            <span className="h-px flex-1 bg-outline-variant" aria-hidden="true" />
            <p className="font-label text-label-lg text-secondary uppercase tracking-widest text-center">
              Experience Premium Beauty &amp; Grooming Services
            </p>
            <span className="h-px flex-1 bg-outline-variant" aria-hidden="true" />
          </div>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Discover luxury beauty treatments and professional salon services at Rania Khan Signature Salon.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span>Book Appointment</span>
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface-container-low border border-primary-container text-on-surface font-label text-label-lg uppercase hover:bg-surface-container-high hover:border-primary transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span>Explore Services</span>
            </a>
          </div>

          <div className="flex items-center gap-gutter-md pt-gutter-sm">
            <div className="flex items-center gap-1 text-primary" aria-label="4.9 out of 5 stars">
              {Array.from({length: 5}).map((_, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined material-symbols-filled text-title-lg"
                  aria-hidden="true"
                >
                  star
                </span>
              ))}
            </div>
            <span className="font-body text-body-md text-on-surface-variant tabular-nums">
              <strong className="text-on-surface">{SALON_INFO.rating}</strong> · {SALON_INFO.totalReviews}{' '}
              Verified Reviews in Faisalabad
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <SalonImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="Rania Khan Signature Salon"
              className="w-full h-96 lg:h-[520px] object-cover object-top"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/40 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          <div className="absolute bottom-6 right-4 sm:right-6 bg-background/95 border border-primary-container rounded-full w-36 h-36 flex flex-col items-center justify-center text-center p-gutter-md shadow-lg">
            <span
              className="material-symbols-outlined material-symbols-filled text-primary text-title-lg"
              aria-hidden="true"
            >
              workspace_premium
            </span>
            <span className="font-display text-headline-md text-primary leading-none mt-1 tabular-nums">
              5-STAR
            </span>
            <span className="font-label text-label-sm text-on-surface uppercase tracking-widest mt-1">
              Experience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
