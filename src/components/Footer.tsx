import {NAV_LINKS, SALON_INFO, SERVICES} from '../data/salonData';
import {MonogramLogo} from './MonogramLogo';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({onSelectService}: FooterProps) {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        {/* Brand & Socials */}
        <div className="flex flex-col gap-gutter-md">
          <MonogramLogo size="sm" showCrownPeak={false} />
          <p className="font-body text-body-md text-on-surface-variant">
            Luxury beauty, bridal artistry, and professional grooming in Faisalabad.
          </p>
          <div className="flex items-center gap-gutter-sm">
            <a
              href={SALON_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary hover:border-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
            </a>
            <a
              href={SALON_INFO.phoneHref}
              aria-label="Call Salon"
              className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary hover:border-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
            </a>
            <a
              href="#gallery"
              aria-label="Salon Gallery"
              className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary hover:border-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
            </a>
            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary hover:border-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-label text-label-lg text-primary uppercase tracking-widest mb-1">Quick Links</h4>
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors w-fit"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Services */}
        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-label text-label-lg text-primary uppercase tracking-widest mb-1">Services</h4>
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.title)}
              className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors text-left w-fit cursor-pointer"
            >
              {service.title}
            </button>
          ))}
        </div>

        {/* Contact Information */}
        <div className="flex flex-col gap-gutter-sm">
          <h4 className="font-label text-label-lg text-primary uppercase tracking-widest mb-1">Contact Info</h4>
          <p className="font-body text-body-md text-on-surface-variant">{SALON_INFO.address}</p>
          <a
            href={SALON_INFO.phoneHref}
            className="font-mono text-mono-md text-on-surface hover:text-primary transition-colors tabular-nums w-fit"
          >
            {SALON_INFO.phoneDisplay}
          </a>
          <p className="font-mono text-mono-md text-on-surface-variant tabular-nums">{SALON_INFO.plusCode}</p>
          <p className="font-body text-body-md text-primary">{SALON_INFO.hours}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-outline font-body text-body-md">
        <span>© 2026 Rania Khan Signature Salon. All rights reserved.</span>
        <span>Faisalabad, Pakistan</span>
      </div>
    </footer>
  );
}
