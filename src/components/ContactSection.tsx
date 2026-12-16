import {type FormEvent, useState} from 'react';
import {type BookingRecord, SALON_INFO, SERVICES} from '../data/salonData';

interface ContactSectionProps {
  onOpenBooking: (serviceName?: string) => void;
  onCreateBooking: (input: Omit<BookingRecord, 'id' | 'createdAt'>) => BookingRecord;
}

export function ContactSection({onOpenBooking, onCreateBooking}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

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
      notes: notes.trim() || undefined,
    });
    setConfirmedBooking(created);
    setName('');
    setPhone('');
    setDate('');
    setNotes('');
  };

  const whatsappBookingHref = confirmedBooking
    ? `${SALON_INFO.whatsappHref}?text=${encodeURIComponent(
        `Hello Rania Khan Signature Salon, I just requested an appointment (${confirmedBooking.id}).\nName: ${confirmedBooking.name}\nService: ${confirmedBooking.service}\nPreferred Date: ${confirmedBooking.date}${
          confirmedBooking.notes ? `\nNotes: ${confirmedBooking.notes}` : ''
        }`,
      )}`
    : SALON_INFO.whatsappHref;

  return (
    <section id="contact" className="bg-surface py-section border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
        {/* Luxury Quick-Action Banner */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-xl grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-lg">
          <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-primary uppercase">Ready to Transform Your Look?</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Book your appointment today and experience Rania Khan Signature Salon.
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-wrap items-center justify-start lg:justify-end gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="flex items-center gap-gutter-sm text-left group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
            >
              <span className="w-11 h-11 rounded-full bg-surface-container-low border border-primary-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-150 shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  calendar_month
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-label text-label-lg text-on-surface uppercase">Book Appointment</span>
                <span className="font-body text-body-md text-on-surface-variant">Quick &amp; Easy Booking</span>
              </span>
            </button>

            <a
              href={SALON_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-sm text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
            >
              <span className="w-11 h-11 rounded-full bg-surface-container-low border border-primary-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-150 shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-label text-label-lg text-on-surface uppercase">WhatsApp Us</span>
                <span className="font-body text-body-md text-on-surface-variant">Chat with our Team</span>
              </span>
            </a>

            <a
              href={SALON_INFO.phoneHref}
              className="flex items-center gap-gutter-sm text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
            >
              <span className="w-11 h-11 rounded-full bg-surface-container-low border border-primary-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors duration-150 shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-label text-label-lg text-primary uppercase">Call Now</span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">{SALON_INFO.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </div>

        {/* Location Details + Map & Inline Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left: Location, Map & Contact Buttons */}
          <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-lg text-primary uppercase tracking-widest">Visit Us</span>
              <h3 className="font-headline text-headline-lg text-on-surface">{SALON_INFO.fullName}</h3>
              <div className="flex flex-col gap-gutter-sm text-on-surface-variant">
                <p className="flex items-start gap-gutter-sm font-body text-body-md">
                  <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <span>{SALON_INFO.address}</span>
                </p>
                <p className="flex items-center gap-gutter-sm font-mono text-mono-md tabular-nums">
                  <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                    pin_drop
                  </span>
                  <span>Plus Code: {SALON_INFO.plusCode}</span>
                </p>
                <p className="flex items-center gap-gutter-sm font-mono text-mono-md tabular-nums">
                  <span className="material-symbols-outlined text-primary text-title-lg shrink-0" aria-hidden="true">
                    call
                  </span>
                  <a href={SALON_INFO.phoneHref} className="text-on-surface hover:text-primary transition-colors">
                    {SALON_INFO.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>Call Now</span>
                </a>
                <a
                  href={SALON_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-surface-container border border-primary-container text-on-surface font-label text-label-lg uppercase hover:bg-surface-container-high transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp Contact</span>
                </a>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-surface-container border border-outline-variant text-on-surface font-label text-label-lg uppercase hover:border-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    directions
                  </span>
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            <div className="relative w-full h-64 rounded overflow-hidden border border-outline-variant bg-surface-container">
              <iframe
                title="Rania Khan Signature Salon Location Map"
                src={SALON_INFO.mapsEmbedUrl}
                className="relative z-10 w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Functional Appointment Booking Form */}
          <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div>
              <span className="font-label text-label-lg text-primary uppercase tracking-widest">Reservations</span>
              <h3 className="font-headline text-headline-lg text-on-surface mt-1">Book an Appointment</h3>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                Reserve your luxury treatment at Soha Mall, Faisalabad.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface-variant uppercase">Full Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded bg-surface-container-lowest border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface-variant uppercase">Phone Number</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3 text-primary text-title-md pointer-events-none"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 3XX XXXXXXX"
                      className="w-full rounded bg-surface-container-lowest border border-outline-variant pl-10 pr-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </label>
              </div>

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

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface-variant uppercase">Notes (Optional)</span>
                <textarea
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any styling preferences or bridal consultation details..."
                  className="w-full rounded bg-surface-container-lowest border border-outline-variant px-gutter-md py-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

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
                className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container font-label text-label-lg uppercase hover:bg-primary transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check_circle
                </span>
                <span>Confirm Appointment</span>
              </button>

              {confirmedBooking && (
                <div
                  role="status"
                  className="p-gutter-md rounded bg-surface-container border border-primary-container text-on-surface font-body text-body-md flex flex-col gap-gutter-sm"
                >
                  <p>
                    Thank you, <strong className="text-primary">{confirmedBooking.name}</strong>! Your appointment
                    request (<span className="font-mono text-primary tabular-nums">{confirmedBooking.id}</span>) for{' '}
                    <strong>{confirmedBooking.service}</strong> on{' '}
                    <span className="font-mono tabular-nums">{confirmedBooking.date}</span> has been received. Our
                    concierge will confirm shortly via call or WhatsApp.
                  </p>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <a
                      href={whatsappBookingHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-label-lg uppercase font-label text-primary hover:underline"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        chat
                      </span>
                      <span>Confirm Faster on WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
