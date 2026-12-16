import {type FormEvent, useEffect, useState} from 'react';
import {type BookingRecord, SALON_INFO, SERVICES} from '../data/salonData';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
  onCreateBooking: (input: Omit<BookingRecord, 'id' | 'createdAt'>) => BookingRecord;
}

export function BookingModal({isOpen, initialService, onClose, onCreateBooking}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [date, setDate] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setService(initialService || SERVICES[0].title);
      setConfirmedBooking(null);
      setFormError(null);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedServiceItem = SERVICES.find((s) => s.title === service) ?? SERVICES[0];
  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (!date) {
      setFormError('Please choose a preferred date.');
      return;
    }

    setFormError(null);
    const created = onCreateBooking({
      name: trimmedName,
      phone: trimmedPhone,
      service,
      date,
    });
    setConfirmedBooking(created);
    setName('');
    setPhone('');
    setDate('');
  };

  const whatsappBookingHref = confirmedBooking
    ? `${SALON_INFO.whatsappHref}?text=${encodeURIComponent(
        `Hello Rania Khan Signature Salon, I booked an appointment (${confirmedBooking.id}).\nName: ${confirmedBooking.name}\nService: ${confirmedBooking.service}\nPreferred Date: ${confirmedBooking.date}`,
      )}`
    : SALON_INFO.whatsappHref;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalTitle"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-background/85 backdrop-blur-xs flex items-center justify-center p-gutter-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-surface-container-low border border-primary-container rounded-lg p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-lg text-primary uppercase tracking-widest">Concierge</span>
            <h3 id="bookingModalTitle" className="font-headline text-headline-lg text-on-surface mt-1">
              Book Appointment
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-primary hover:border-primary transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="text-body-md text-on-surface-variant border-y border-outline-variant py-gutter-sm">
          <span className="text-primary font-title">{selectedServiceItem.duration}</span>
          <span aria-hidden="true"> · </span>
          <span>{selectedServiceItem.highlights.join(' · ')}</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface-variant uppercase">Full Name</span>
            <input
              type="text"
              name="name"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded bg-surface-container-lowest border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-on-surface-variant uppercase">Phone Number</span>
            <input
              type="tel"
              name="phone"
              required
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92 3XX XXXXXXX"
              className="w-full rounded bg-surface-container-lowest border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface-variant uppercase">Service</span>
              <select
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded bg-surface-container-lowest border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface-variant uppercase">Preferred Date</span>
              <input
                type="date"
                name="date"
                required
                min={todayStr}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded bg-surface-container-lowest border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          {formError && (
            <div
              role="alert"
              className="p-gutter-md rounded bg-surface-container border border-error text-error font-body text-body-md flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                error
              </span>
              <span>{formError}</span>
            </div>
          )}

          <button
            type="submit"
            className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              calendar_month
            </span>
            <span>Confirm Appointment</span>
          </button>

          {confirmedBooking && (
            <div
              role="status"
              className="p-gutter-md rounded bg-surface-container border border-primary-container text-on-surface font-body text-body-md flex flex-col gap-gutter-sm"
            >
              <p>
                Thank you, <strong className="text-primary">{confirmedBooking.name}</strong>! Your appointment request (
                <span className="font-mono text-primary tabular-nums">{confirmedBooking.id}</span>) for{' '}
                <strong>{confirmedBooking.service}</strong> on{' '}
                <span className="font-mono tabular-nums">{confirmedBooking.date}</span> has been received. We will
                confirm with you shortly.
              </p>
              <a
                href={whatsappBookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-label-lg uppercase font-label text-primary hover:underline w-fit"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Send Details on WhatsApp</span>
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
