import {useState} from 'react';
import {NAV_LINKS} from '../data/salonData';
import {MonogramLogo} from './MonogramLogo';

interface HeaderProps {
  activeSection: string;
  onOpenBooking: (serviceName?: string) => void;
}

export function Header({activeSection, onOpenBooking}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#home"
          className="group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <MonogramLogo size="md" showCrownPeak />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`font-label text-label-lg uppercase pb-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-primary border-b border-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span>Book Appointment</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileDrawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low border border-outline-variant text-primary hover:border-primary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobileDrawer"
          className="lg:hidden bg-surface-container-low border-t border-outline-variant px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={handleNavClick}
                  className={`font-label text-label-lg uppercase py-1 transition-colors ${
                    isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span>Book Appointment</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
