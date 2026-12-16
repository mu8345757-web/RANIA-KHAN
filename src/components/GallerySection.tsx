import {useState} from 'react';
import {GALLERY_ITEMS} from '../data/salonData';
import {SalonImage} from './SalonImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

type GalleryFilter = 'all' | 'women' | 'men';

export function GallerySection({onOpenLightbox}: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const visibleItems = GALLERY_ITEMS.map((item, globalIndex) => ({item, globalIndex})).filter(({item}) =>
    filter === 'all' ? true : item.category === filter,
  );

  return (
    <section id="gallery" className="bg-surface py-section border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-lg text-primary uppercase tracking-widest">Gallery</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            Inside Rania Khan Signature Salon
          </h2>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="mt-gutter-sm inline-flex items-center gap-1 p-1 rounded bg-surface-container-low border border-outline-variant"
          >
            {(
              [
                {id: 'all', label: 'All Photos'},
                {id: 'women', label: 'Bridal & Salon'},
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

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {visibleItems.map(({item, globalIndex}) => {
            const isFeaturedWide = item.id === 'women-spa-massage-gallery';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(globalIndex)}
                className={`group relative overflow-hidden rounded border border-outline-variant bg-surface-container-low h-64 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer ${
                  isFeaturedWide ? 'sm:col-span-2' : ''
                }`}
              >
                <SalonImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.label}
                  fallbackIcon="photo_camera"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-250"
                />
                <div className="absolute inset-x-0 bottom-0 bg-background/95 border-t border-outline-variant p-gutter-md text-left">
                  <span className="font-label text-label-lg text-primary uppercase">{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
