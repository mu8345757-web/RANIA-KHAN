import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BookingModal} from './components/BookingModal';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {GalleryLightbox} from './components/GalleryLightbox';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesSection} from './components/ServicesSection';
import {TrustBar} from './components/TrustBar';
import {type BookingRecord, NAV_LINKS, SERVICES} from './data/salonData';

const BOOKINGS_STORAGE_KEY = 'rk_signature_salon_bookings_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6]},
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenBooking = useCallback((serviceName?: string) => {
    setSelectedService(serviceName || SERVICES[0].title);
    setBookingModalOpen(true);
  }, []);

  const handleCreateBooking = useCallback((input: Omit<BookingRecord, 'id' | 'createdAt'>): BookingRecord => {
    const code = `RK-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      ...input,
      id: code,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [record, ...prev]);
    return record;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Header activeSection={activeSection} onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <HeroSection onOpenBooking={handleOpenBooking} />
        <TrustBar />
        <ServicesSection onSelectService={handleOpenBooking} />
        <AboutSection onBookConsultation={() => handleOpenBooking('Makeup & Bridal')} />
        <GallerySection onOpenLightbox={(index) => setLightboxIndex(index)} />
        <ReviewsSection />
        <ContactSection onOpenBooking={handleOpenBooking} onCreateBooking={handleCreateBooking} />
      </main>

      <Footer onSelectService={handleOpenBooking} />

      <BookingModal
        isOpen={bookingModalOpen}
        initialService={selectedService}
        onClose={() => setBookingModalOpen(false)}
        onCreateBooking={handleCreateBooking}
      />

      <GalleryLightbox
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
