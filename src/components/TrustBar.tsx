import {TRUST_ITEMS} from '../data/salonData';

export function TrustBar() {
  return (
    <section aria-label="Salon Standards" className="bg-surface-container-lowest border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-lg grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-lg divide-y sm:divide-y-0 lg:divide-x divide-outline-variant">
        {TRUST_ITEMS.map((item, idx) => (
          <div
            key={item.label}
            className={`flex items-center justify-center gap-gutter-sm pt-gutter-sm sm:pt-0 lg:px-gutter-md ${
              idx === TRUST_ITEMS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
            }`}
          >
            <span className="material-symbols-outlined text-primary text-headline-md shrink-0" aria-hidden="true">
              {item.icon}
            </span>
            <span className="font-label text-label-lg text-on-surface uppercase">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
