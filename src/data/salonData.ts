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
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAyDL6aF23we1Or2Pt4f-d7nhonA0rROLZT286w9_OIppoeeDFYoSkY_lt9-irva-yB5uGtip_r3Ah2oilpF6KTgkzNm7gXsaW6XhkAcKxms5B_OiHahZGG-YeRO6p2woXrjOCZ6Lms5ortNLXfV2_bJzDSJYI0KUQi5W30TxekLG9k87Q3oa8acclWnYq0XQ1ntVTyknYty5CWhuR8ZYOE1AisYcc92Wloz18g2-6E5TQzGFE',
  alt: 'Luxury beauty salon model showcasing luminous makeup and glossy styled hair at Rania Khan Signature Salon',
};

export const ABOUT_INTERIOR_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrBbpV9udm_87rWGxLf86_7xHWMu7fBX7yWTx876dg6gEzLglZKR7T4fQNb1gx68TvVRqLmN70e9-f3vGz14eSyOudynFegUAUyjS1lAkpW_pf2YjmRD9daisnEr_G2iEtlETCI-2yOgkVJuhktvade4bO-cEx8cW9Kgnrp2FXhQpRo3xUmDgJ4_GRSEHr4W_mcVLTwMTmygJzRl97Sc0UxObqFvVedfFiXk5-7xmQBMb6nKeuQShAw1eQ',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDW-vICRRGOG0zWKieuIU86RkY0NNLf2JYdh-VpxxP1GGhy0OYYtkqCbkpZmZyfxAOpfLnOUm7SsnxzYgwOviN2wOyNvD1pqgJiCY0a4Yzn3dbr0-s4rFobGeKgguTGwgrABXCuoMEmglUEvXvb5Ox7jQIacBGvmxzsaEHKWiMGraRMZ2FjfvNYLnLytKGfnUE1lYAlJqQvAc18SyAM2xqW8U8qgfIdE52BsvmSYiG_2nHeNZwMSw',
    alt: 'Hair Care and Styling',
    duration: '60 – 120 mins',
    highlights: ['Signature Cut & Blowout', 'Keratin & Hair Glossing', 'Balayage & Custom Color'],
  },
  {
    id: 'skin',
    title: 'Skin Care & Facials',
    category: 'women',
    icon: 'face_retouching_natural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD0_oqytqqppYyGfsHYc5lHVPr8xOpA-lVzhlhav5Ntv9nhe4oDlqWOpepbAGmYp8atEw73cf1UWBtZyk6q_WmPW3XsbpnL662JAOyNV55CTlG7LlGhwnAzoNQ9U5oz33PbNwvPz-fUP8tORVaTRMG6Si3QCVNVNY_NNs6wOLbnK6JRQ15ddUI0OR9MJ3HyMCZ1xXOS1g9SBjQhyLtUX4_DbFW6e-wYS9DFjUN8RjiNrjaVwNav3w',
    alt: 'Skin Care and Facials',
    duration: '60 – 90 mins',
    highlights: ['24K Gold Radiance Facial', 'Hydra-Glow Skin Therapy', 'Deep Pore Detoxification'],
  },
  {
    id: 'makeup',
    title: 'Makeup & Bridal',
    category: 'women',
    icon: 'brush',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDmhUEkWDzEb_qu_XTMadCoxDY5y02T3NyanRZ8PaDNM5LzsbqNewp2Mg5YiNZZRwTnQs0EnOdotLjzbKOhI2b29Z_DMk7KM28gEGzy1_us4voiroCzoGN-GL_ObBFqzCI0y2UVgS97ZfFE9_ELPhLVIhtavlvR-PX4F7ZZUJjF0SPzOWv9APQ608-9Q2v9QSBiAOCeX9vRgLfrZmqXbJvIHRJvC_2ER1WbDvJJ6IOq_a5Qjf0Qk9OuGw',
    alt: 'Makeup and Bridal',
    duration: '90 – 180 mins',
    highlights: ['Signature Bridal Artistry', 'Party & Walima Glam', 'Bespoke Trial Consultation'],
  },
  {
    id: 'nails',
    title: 'Nail Art & Extensions',
    category: 'women',
    icon: 'back_hand',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKndVdsEWPUQ1k5rKy3OMrL91avh06WNUBEPoYbb9vMrz5v1XCy0wKaHd9FgmxrdYnPVt0PkilgNHYA90jiolV2979hxeVgryOT6eyJKX4u_GkMVkLa6Vj9t9VN2-337mauMxvVrNJ3ZQTp9a50o59iaNE976wgIoWr1yD28WoeGJ9g0oS3XlDe4pU6RTK6GRA3yk42glsC22y2bLWQNETQTxt3xXNQQD_kUyU2-KQgwKaQBh_wMPI',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBZNsxCp5x1TJyU70j3Lths2yIX1GKUaCOEewdipJrEQi22ZQWio95QwFZoKLGbD-A3WSu97OXejVm7DBMpbdalzN8Yy1tFjP0cGyfhXTM1ON5F2LUHXE3YXMPabS3a5Oc3T0qukMXHHmujjRRa87GPbqhZS7QRbz6DzwTgG_W9RyH_HUoodyWwXMhFSFNupvHOns0lhKq2u0tOklHEVpeG6tJJDrlhVgtRYQNHyE8S99XUC8n-NlafJtWkobpu3Q',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBSHdlHr-z4xIJIbJ9T3MEnHkyaYQ6H1K2_Il68yZ316glkhjX3Kyl_X0hYa86oj1aoiW8P7WZdQ4XbPXHYP7fXMYORCVKTsl9hPDpCAVaVbK3Y557kt0x6FVgNnJcgfJOwhckVbh_XKWUsLOzQf6StiQXJR17vr3TsBWW631R2W0RGKKDyv5Dfq7EE5qpYvZ0p-azKsUcW-_A6Ic-xOdl2Am_7I_DOsxebAR6pOYCsUkx9hvGifC-coA',
    alt: 'Bridal Hairstyling and Updo',
  },
  {
    id: 'bridal',
    label: 'Bridal Makeup',
    caption: 'Signature Bridal Makeup',
    category: 'women',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDmhUEkWDzEb_qu_XTMadCoxDY5y02T3NyanRZ8PaDNM5LzsbqNewp2Mg5YiNZZRwTnQs0EnOdotLjzbKOhI2b29Z_DMk7KM28gEGzy1_us4voiroCzoGN-GL_ObBFqzCI0y2UVgS97ZfFE9_ELPhLVIhtavlvR-PX4F7ZZUJjF0SPzOWv9APQ608-9Q2v9QSBiAOCeX9vRgLfrZmqXbJvIHRJvC_2ER1WbDvJJ6IOq_a5Qjf0Qk9OuGw',
    alt: 'Signature Bridal Makeup',
  },
  {
    id: 'treatments',
    label: 'Beauty Treatments',
    caption: 'Private Facial & Spa Suite',
    category: 'women',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCGOTO62nNJ4RM8YsO6-v5EE7BHfVP42x1FHpBbgI3oJpixorza2-lJw-jkPwa0w5SVAVlQSrrFJHBBgK0GuJw9kokV-TaDPHEmNR7I8EqV76tE9TDTTs6bWUUnreaYH8uOXqETViqPo0dzofxx2HtgyE2SU40SIwCtV4hhV9GRfmS1O5ZfYV9yPK9NxQhrZIrkS1eqwLpqpe42uPyNrlYihmh16fEWVjaXk6YEWuKUNGFuzohg6rHzcZUbKQ',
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
