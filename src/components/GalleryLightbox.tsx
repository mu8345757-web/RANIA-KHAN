import {useEffect} from 'react';
import {GALLERY_ITEMS} from '../data/salonData';
import {SalonImage} from './SalonImage';

interface GalleryLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({activeIndex, onClose, onChangeIndex}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % GALLERY_ITEMS.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const currentItem = GALLERY_ITEMS[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % GALLERY_ITEMS.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Image Preview"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xs flex items-center justify-center p-gutter-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full bg-surface-container-low border border-primary-container rounded-lg overflow-hidden"
      >
        <button
          type="button"
          aria-label="Close preview"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-background/90 border border-primary-container text-primary flex items-center justify-center hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>

        <button
          type="button"
          aria-label="Previous image"
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/85 border border-outline-variant text-primary flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chevron_left
          </span>
        </button>

        <button
          type="button"
          aria-label="Next image"
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/85 border border-outline-variant text-primary flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chevron_right
          </span>
        </button>

        <SalonImage
          src={currentItem.image}
          alt={currentItem.alt}
          fallbackTitle={currentItem.caption}
          fallbackIcon="photo_camera"
          className="w-full h-[55vh] max-h-[75vh] object-cover object-top"
        />

        <div className="p-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
          <p className="font-headline text-title-lg text-primary">{currentItem.caption}</p>
          <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
            {activeIndex + 1} / {GALLERY_ITEMS.length}
          </span>
        </div>
      </div>
    </div>
  );
}
