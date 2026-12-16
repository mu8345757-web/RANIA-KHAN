import {useState} from 'react';
import {SERVICES} from '../data/salonData';
import {SalonImage} from './SalonImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

type ServiceFilter = 'all' | 'women' | 'men';

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');

  const womenServices = SERVICES.filter((s) => s.category === 'women');
  const menServices = SERVICES.filter((s) => s.category === 'men');

  return (
    <section id="services" className="bg-surface py-section">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-lg text-primary uppercase tracking-widest">Our Services</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Luxury Beauty &amp; Grooming Services
          </h2>

          <div
            role="tablist"
            aria-label="Filter salon services"
            className="mt-gutter-sm inline-flex items-center gap-1 p-1 rounded bg-surface-container-low border border-outline-variant"
          >
            {(
              [
                {id: 'all', label: 'All Services'},
                {id: 'women', label: "Women's Beauty"},
                {id: 'men', label: "Men's & Boy's Grooming"},
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-gutter-md py-2 rounded-sm font-label text-label-lg uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {(filter === 'all' || filter === 'women') && (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {womenServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.title)}
                className="h-full text-left cursor-pointer group bg-surface-container-low border border-outline-variant rounded overflow-hidden flex flex-col justify-between hover:border-primary-container transition-transform duration-150 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="p-gutter-md text-center w-full flex flex-col items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                    {service.icon}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface uppercase">{service.title}</h3>
                </div>
                <div className="h-48 w-full overflow-hidden bg-surface-container">
                  <SalonImage
                    src={service.image}
                    alt={service.alt}
                    fallbackTitle={service.title}
                    fallbackIcon={service.icon}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-250"
                  />
                </div>
              </button>
            ))}
          </div>
        )}

        {(filter === 'all' || filter === 'men') && (
          <div className="w-full flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="h-px flex-1 bg-outline-variant" aria-hidden="true" />
              <span className="font-label text-label-lg text-secondary uppercase tracking-widest whitespace-nowrap">
                Men&apos;s &amp; Boy&apos;s Signature Grooming
              </span>
              <span className="h-px flex-1 bg-outline-variant" aria-hidden="true" />
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              {menServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="h-full text-left cursor-pointer group bg-surface-container-low border border-outline-variant rounded overflow-hidden flex flex-col justify-between hover:border-primary-container transition-transform duration-150 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <div className="p-gutter-md text-center w-full flex flex-col items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                      {service.icon}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface uppercase">{service.title}</h3>
                  </div>
                  <div className="h-48 w-full overflow-hidden bg-surface-container">
                    <SalonImage
                      src={service.image}
                      alt={service.alt}
                      fallbackTitle={service.title}
                      fallbackIcon={service.icon}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-250"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => onSelectService(filter === 'men' ? menServices[0].title : SERVICES[0].title)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
        >
          <span>Book a Luxury Service</span>
        </button>
      </div>
    </section>
  );
}
