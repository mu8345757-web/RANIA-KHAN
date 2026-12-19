export interface ServiceItem {
  id: string;
  title: string;
  category: 'women' | 'men';
  icon: string;
  image: string;
  alt: string;
  highlights: string[];
  duration: string;
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  category: 'women' | 'men';
  image: string;
  alt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  quote: string;
  rating: number;
}

export interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  notes?: string;
  createdAt: string;
}

export const SALON_INFO = {
  name: 'RANIA KHAN',
  subname: 'Signature Salon',
  fullName: 'Rania Khan Signature Salon',
  phoneDisplay: '+92 317 8666615',
  phoneHref: 'tel:+923178666615',
  whatsappHref: 'https://wa.me/923178666615',
  whatsappNumber: '923178666615',
  address: 'Soha Mall, Main Lahore - Sheikhupura - Faisalabad Road, Faisalabad, Pakistan',
  plusCode: 'F578+Q8 Faisalabad, Pakistan',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=F578%2BQ8+Faisalabad+Pakistan',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sF578%2BQ8+Faisalabad+Pakistan',
  hours: 'Open Daily · Closes 8:00 PM',
  rating: '4.9/5',
  totalReviews: 10,
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_salon_model_1797509306557.jpg',
  alt: 'Luxury beauty salon model showcasing luminous makeup and glossy styled hair at Rania Khan Signature Salon',
};

export const ABOUT_INTERIOR_IMAGE = {
  src: '/src/assets/images/about_salon_interior_1797509307530.jpg',
  alt: 'Luxury interior of Rania Khan Signature Salon with gold-framed mirrors and marble floors',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact Us' },
] as const;

export const TRUST_ITEMS = [
  { icon: 'diamond', label: 'Premium Quality Products' },
  { icon: 'badge', label: 'Expert Professionals' },
  { icon: 'verified_user', label: 'Hygiene & Safety' },
  { icon: 'auto_awesome', label: 'Luxury Experience' },
  { icon: 'favorite', label: 'Customer Satisfaction' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'hair',
    title: 'Hair Care & Styling',
    category: 'women',
    icon: 'content_cut',
    image: '/src/assets/images/service_hair_care_1797509306877.jpg',
    alt: 'Hair Care and Styling',
    duration: '60 – 120 mins',
    highlights: ['Signature Cut & Blowout', 'Keratin & Hair Glossing', 'Balayage & Custom Color'],
  },
  {
    id: 'skin',
    title: 'Skin Care & Facials',
    category: 'women',
    icon: 'face_retouching_natural',
    image: '/src/assets/images/service_skin_facials_1797509308922.jpg',
    alt: 'Skin Care and Facials',
    duration: '60 – 90 mins',
    highlights: ['24K Gold Radiance Facial', 'Hydra-Glow Skin Therapy', 'Deep Pore Detoxification'],
  },
  {
    id: 'makeup',
    title: 'Makeup & Bridal',
    category: 'women',
    icon: 'brush',
    image: '/src/assets/images/service_bridal_makeup_1797509309434.jpg',
    alt: 'Makeup and Bridal',
    duration: '90 – 180 mins',
    highlights: ['Signature Bridal Artistry', 'Party & Walima Glam', 'Bespoke Trial Consultation'],
  },
  {
    id: 'nails',
    title: 'Nail Art & Extensions',
    category: 'women',
    icon: 'back_hand',
    image: '/src/assets/images/service_nail_art_1797509308387.jpg',
    alt: 'Nail Art and Extensions',
    duration: '45 – 90 mins',
    highlights: ['Sculpted Acrylic Extensions', 'French Gel Manicure', 'Bespoke Bridal Nail Art'],
  },
  {
    id: 'spa',
    title: 'Body Spa & Relaxation',
    category: 'women',
    icon: 'spa',
    image: '/src/assets/images/luxury_spa_sanctuary_1797423444280.jpg',
    alt: 'Luxury obsidian and gold aromatherapy spa lounge at Rania Khan Signature Salon',
    duration: '60 – 90 mins',
    highlights: ['Aromatherapy Body Polish', 'Relaxing Moroccan Ritual', 'Luxury Mani-Pedi Lounge'],
  },
  {
    id: 'professional',
    title: 'Professional Beauty Services',
    category: 'women',
    icon: 'auto_awesome',
    image: '/src/assets/images/hero_salon_model_1797509306557.jpg',
    alt: 'Professional Beauty Services',
    duration: '45 – 120 mins',
    highlights: ['Precision Brow Sculpting', 'Lash Lift & Tint', 'Full Grooming Packages'],
  },
  {
    id: 'women-haircut',
    title: "Signature Girl's Haircut",
    category: 'women',
    icon: 'content_cut',
    image: '/src/assets/images/pakistani_girl_haircut_1797423143718.jpg',
    alt: 'Young Pakistani woman getting a precision layered haircut in Rania Khan Signature Salon',
    duration: '45 – 75 mins',
    highlights: ['Face-Framing Layers', 'Precision Trim & Shaping', 'Silky Blow-Dry Finish'],
  },
  {
    id: 'women-blowout',
    title: 'Layered Cut & Blowout',
    category: 'women',
    icon: 'auto_awesome',
    image: '/src/assets/images/pakistani_girl_hairstyle_1797423143796.jpg',
    alt: 'Pakistani woman showcasing voluminous glossy layered haircut and soft waves',
    duration: '60 – 90 mins',
    highlights: ['Step & Feather Cut', 'Voluminous Soft Waves', 'Silk Gloss Serum Finish'],
  },
  {
    id: 'men-hair',
    title: "Men's Haircut & Styling",
    category: 'men',
    icon: 'content_cut',
    image: '/src/assets/images/boy_hair_styling_1797338588675.jpg',
    alt: "Young man receiving a precision luxury haircut and styling at Rania Khan Signature Salon",
    duration: '45 – 60 mins',
    highlights: ['Signature Fade & Scissor Cut', 'Textured Blowout Styling', 'Scalp Detox Wash'],
  },
  {
    id: 'men-beard',
    title: 'Beard Trim & Hot Towel',
    category: 'men',
    icon: 'face',
    image: '/src/assets/images/boy_beard_grooming_1797338588526.jpg',
    alt: 'Well-groomed young man enjoying a classic beard trim and hot towel ritual',
    duration: '30 – 45 mins',
    highlights: ['Precision Beard Sculpting', 'Aromatic Hot Towel Ritual', 'Beard Oil Conditioning'],
  },
  {
    id: 'men-facial',
    title: "Men's Facial & Skin Care",
    category: 'men',
    icon: 'spa',
    image: '/src/assets/images/boy_skin_facial_1797338589282.jpg',
    alt: 'Young man relaxing during a luxury skincare facial treatment in a private suite',
    duration: '45 – 75 mins',
    highlights: ['Charcoal Pore Cleansing', 'Hydra-Revive Facial', 'Under-Eye & Glow Therapy'],
  },
  {
    id: 'men-groom',
    title: 'Groom Signature Prep',
    category: 'men',
    icon: 'workspace_premium',
    image: '/src/assets/images/boy_groom_showcase_1797338589586.jpg',
    alt: 'Stylish young man with polished hair and grooming for weddings and formal occasions',
    duration: '90 – 120 mins',
    highlights: ['Complete Groom Styling', 'Radiance Facial & Hair Finish', 'Walima & Mehndi Prep'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'interior',
    label: 'Salon Interior',
    caption: 'Luxury Salon Interior',
    category: 'women',
    image: ABOUT_INTERIOR_IMAGE.src,
    alt: 'Luxury Salon Interior',
  },
  {
    id: 'hairstyling',
    label: 'Hairstyling',
    caption: 'Bridal Hairstyling & Updo',
    category: 'women',
    image: '/src/assets/images/service_hair_care_1797509306877.jpg',
    alt: 'Bridal Hairstyling and Updo',
  },
  {
    id: 'bridal',
    label: 'Bridal Makeup',
    caption: 'Signature Bridal Makeup',
    category: 'women',
    image: '/src/assets/images/service_bridal_makeup_1797509309434.jpg',
    alt: 'Signature Bridal Makeup',
  },
  {
    id: 'treatments',
    label: 'Beauty Treatments',
    caption: 'Private Facial & Spa Suite',
    category: 'women',
    image: '/src/assets/images/service_skin_facials_1797509308922.jpg',
    alt: 'Private Facial and Spa Suite',
  },
  {
    id: 'women-haircut-gallery',
    label: "Girl's Haircut",
    caption: 'Signature Pakistani Layered Haircut',
    category: 'women',
    image: '/src/assets/images/pakistani_girl_haircut_1797423143718.jpg',
    alt: 'Pakistani woman receiving a signature layered haircut',
  },
  {
    id: 'women-waves-gallery',
    label: 'Layered Styling',
    caption: 'Voluminous Layered Hair & Blowout',
    category: 'women',
    image: '/src/assets/images/pakistani_girl_hairstyle_1797423143796.jpg',
    alt: 'Pakistani woman with glossy layered hair and soft waves',
  },
  {
    id: 'women-spa-massage-gallery',
    label: 'Aromatherapy Spa Lounge',
    caption: 'Obsidian & Gold Aromatherapy Spa Sanctuary',
    category: 'women',
    image: '/src/assets/images/luxury_spa_sanctuary_1797423444280.jpg',
    alt: 'Serene obsidian and gold luxury spa and aromatherapy relaxation lounge',
  },
  {
    id: 'men-hair-gallery',
    label: "Men's Hair Styling",
    caption: "Men's Signature Cut & Hair Styling",
    category: 'men',
    image: '/src/assets/images/boy_hair_styling_1797338588675.jpg',
    alt: "Men's Precision Haircut and Styling",
  },
  {
    id: 'men-beard-gallery',
    label: 'Beard & Grooming',
    caption: 'Classic Beard Sculpt & Hot Towel Suite',
    category: 'men',
    image: '/src/assets/images/boy_beard_grooming_1797338588526.jpg',
    alt: 'Luxury Beard Trim and Hot Towel Ritual',
  },
  {
    id: 'men-facial-gallery',
    label: "Men's Skin Lounge",
    caption: "Men's Private Facial & Skin Therapy",
    category: 'men',
    image: '/src/assets/images/boy_skin_facial_1797338589282.jpg',
    alt: "Men's Facial Treatment Suite",
  },
  {
    id: 'men-groom-gallery',
    label: 'Groom Lookbook',
    caption: 'Signature Groom & Formal Styling',
    category: 'men',
    image: '/src/assets/images/boy_groom_showcase_1797338589586.jpg',
    alt: 'Styled Young Man Groom Lookbook Portrait',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'The Cringei friendz',
    quote: 'All staff is really nice and friendly. Services are very good.',
    rating: 5,
  },
  {
    id: 'rev-2',
    author: 'Huda Noor',
    quote: 'Best salon in town with luxurious vibes. Quality 10/10.',
    rating: 5,
  },
];
