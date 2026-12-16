import {ABOUT_INTERIOR_IMAGE} from '../data/salonData';
import {SalonImage} from './SalonImage';

interface AboutSectionProps {
  onBookConsultation: () => void;
}

export function AboutSection({onBookConsultation}: AboutSectionProps) {
  return (
    <section id="about" className="bg-background py-section border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-gutter-xl lg:p-12 flex flex-col justify-center gap-gutter-lg">
            <span className="font-label text-label-lg text-primary uppercase tracking-widest">About Us</span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
              Where Beauty Meets Excellence
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Rania Khan Signature Salon is Faisalabad&apos;s premier sanctuary for luxury beauty, bridal artistry, and
              bespoke grooming. Every visit blends world-class techniques, authentic international products, and serene
              hospitality in a refined obsidian-and-gold setting.
            </p>
            <div className="pt-gutter-xs">
              <p className="font-display italic text-headline-md text-primary">Rania Khan</p>
            </div>
            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-surface-container border border-primary-container text-on-surface font-label text-label-lg uppercase hover:bg-surface-container-high hover:border-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                <span>Book Consultation</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-72 lg:min-h-[420px]">
            <SalonImage
              src={ABOUT_INTERIOR_IMAGE.src}
              alt={ABOUT_INTERIOR_IMAGE.alt}
              fallbackTitle="Salon Sanctuary"
              fallbackIcon="diamond"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-surface-container-low/60 via-transparent to-transparent pointer-events-none hidden lg:block"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
