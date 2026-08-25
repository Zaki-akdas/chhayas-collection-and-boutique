/**
 * ─────────────────────────────────────────────────────────────
 *  CHHAYAS COLLECTION AND BOUTIQUE — EDITABLE SITE DATA
 * ─────────────────────────────────────────────────────────────
 *  Everything the boutique owner needs to change lives here.
 *  Edit values, reload, done. No component edits required.
 *
 *  ⚠ VERIFIED vs PLACEHOLDER
 *  Fields marked VERIFIED came from the client's brief and must not
 *  change without instruction. Fields marked PLACEHOLDER / EDITABLE
 *  are demo content standing in for information the boutique has not
 *  supplied yet — replace them before going live.
 * ─────────────────────────────────────────────────────────────
 */

export const business = {
  /** VERIFIED */
  name: 'Chhayas Collection And Boutique',
  shortName: 'Chhayas',
  /** VERIFIED */
  category: 'Boutique',
  /** VERIFIED */
  address: {
    line1: 'Shop No. 2',
    line2: '752-A, Ashoka Garden Road',
    line3: 'Ashoka Garden',
    line4: 'Bhopal — 462023',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    postalCode: '462023',
    country: 'India',
  },
  /** VERIFIED — digits only, used for wa.me links */
  whatsappNumber: '919753465551',
  /** VERIFIED — display format */
  phoneDisplay: '+91 97534 65551',
  /** VERIFIED — current local listing */
  rating: 5.0,
  reviewCount: 7,
  /**
   * ⚠ PLACEHOLDER — MUST BE VERIFIED BEFORE PRODUCTION.
   * No social profile was supplied, so no handle or URL is invented.
   * When confirmed, set `url` to the real profile and `label` to the handle.
   */
  social: {
    label: 'Social Profile — Verify Link',
    url: '#',
    verified: false,
  },
  /**
   * ⚠ PLACEHOLDER — opening hours were NOT supplied and are not
   * displayed anywhere on the site. Fill in once confirmed.
   */
  hours: null as null | { label: string; value: string }[],
} as const;

/** Builds a wa.me deep link with a pre-filled, URL-encoded message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** VERIFIED message templates from the brief. */
export const whatsappMessages = {
  general: 'Hello Chhayas Collection And Boutique, I would like to know more about your collection.',
  collection: 'Hello Chhayas Collection And Boutique, I would like to see your latest collection.',
  /** Used for a product quick view; product name is appended. */
  product:
    'Hello Chhayas Collection And Boutique, I am interested in this design and would like to know more about its availability and details.',
  visit: 'Hello, I would like to visit Chhayas Collection And Boutique. Please share the details.',
} as const;

/** Google Maps directions query built from the verified address. */
export const mapsDirectionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(
    `${business.name}, ${business.address.line1}, ${business.address.line2}, ${business.address.line3}, ${business.address.city}, ${business.address.state} ${business.address.postalCode}`
  );

export const mapsEmbedUrl =
  'https://www.google.com/maps?q=' +
  encodeURIComponent(
    `${business.name}, ${business.address.line2}, ${business.address.line3}, ${business.address.city} ${business.address.postalCode}`
  ) +
  '&output=embed';

export const seo = {
  title: 'Chhayas Collection And Boutique Bhopal | Fashion Boutique',
  description:
    'Discover Chhayas Collection And Boutique in Ashoka Garden, Bhopal. Explore curated fashion collections and enquire directly through WhatsApp.',
  keywords: [
    'Chhayas Collection And Boutique Bhopal',
    'Boutique in Ashoka Garden',
    'Boutique Bhopal',
    'Fashion Boutique Bhopal',
    'Ashoka Garden Boutique',
    "Women's Boutique Bhopal",
    'Fashion Collection Bhopal',
    'Ethnic Wear Bhopal',
    'Party Wear Bhopal',
    'Boutique near Ashoka Garden',
  ],
  ogImage: '/img/hero-main.jpg',
};

/* ────────────────────────────────────────────────────────────
   NAVIGATION
   ──────────────────────────────────────────────────────────── */
export type NavItem = { id: string; index: string; label: string };

export const navItems: NavItem[] = [
  { id: 'home', index: '01', label: 'Home' },
  { id: 'collections', index: '02', label: 'Collections' },
  { id: 'lookbook', index: '03', label: 'Lookbook' },
  { id: 'enquiry', index: '05', label: 'Enquiry' },
  { id: 'about', index: '06', label: 'About' },
  { id: 'visit', index: '08', label: 'Visit Us' },
];

/* ────────────────────────────────────────────────────────────
   COLLECTIONS — 02 / EXPLORE
   ⚠ EDITABLE: these six categories are demo placeholders until
   the boutique confirms its actual collection structure.
   ──────────────────────────────────────────────────────────── */
export type Collection = {
  slug: string;
  title: string;
  display: string; // oversized interactive word
  blurb: string;
  image: string;
  alt: string;
};

export const collections: Collection[] = [
  {
    slug: 'new-arrivals',
    title: 'New Arrivals',
    display: 'NEW',
    blurb: 'Fresh boutique styles.',
    image: '/img/cat-new.jpg',
    alt: 'New arrivals at Chhayas Collection And Boutique — contemporary fusion styles in warm beige and plum.',
  },
  {
    slug: 'ethnic',
    title: 'Ethnic Collection',
    display: 'ETHNIC',
    blurb: 'Elegant Indian-inspired fashion.',
    image: '/img/cat-ethnic.jpg',
    alt: 'Ethnic collection at Chhayas Collection And Boutique — a dusty rose silk drape styled for the modern wearer.',
  },
  {
    slug: 'occasion',
    title: 'Occasion Wear',
    display: 'OCCASION',
    blurb: 'Styles for special moments.',
    image: '/img/cat-occasion.jpg',
    alt: 'Occasion wear at Chhayas Collection And Boutique — ivory and beige ensembles with fine embroidery.',
  },
  {
    slug: 'festive',
    title: 'Festive Edit',
    display: 'FESTIVE',
    blurb: 'Fashion for celebrations.',
    image: '/img/cat-festive.jpg',
    alt: 'Festive edit at Chhayas Collection And Boutique — champagne and beige celebration wear.',
  },
  {
    slug: 'party',
    title: 'Party Looks',
    display: 'PARTY',
    blurb: 'Statement styles for evenings.',
    image: '/img/cat-party.jpg',
    alt: 'Party looks at Chhayas Collection And Boutique — draped evening styles in deep chocolate.',
  },
  {
    slug: 'designer',
    title: 'Designer Selection',
    display: 'DESIGNER',
    blurb: 'Curated fashion pieces.',
    image: '/img/cat-designer.jpg',
    alt: 'Designer selection at Chhayas Collection And Boutique — a curated deep plum embroidered garment.',
  },
];

/* ────────────────────────────────────────────────────────────
   LOOKBOOK — 03 / THE CHHAYAS LOOKBOOK
   ⚠ EDITABLE: replace `src` with real boutique photography.
   `orientation` drives the magazine-style asymmetric layout.
   ──────────────────────────────────────────────────────────── */
export type Look = {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  orientation: 'portrait' | 'landscape' | 'wide' | 'square';
  span: string; // tailwind grid span for the editorial layout
  offset?: string; // optional overlap/offset for magazine feel
};

export const looks: Look[] = [
  {
    id: 'look-01',
    label: 'LOOK 01',
    caption: 'Rose silk, softly tailored',
    src: '/img/cat-ethnic.jpg',
    alt: 'Lookbook look 01 — dusty rose silk ethnic styling at Chhayas Collection And Boutique.',
    orientation: 'portrait',
    span: 'md:col-span-5 md:row-span-2',
    offset: 'md:mt-0',
  },
  {
    id: 'look-02',
    label: 'LOOK 02',
    caption: 'The showroom, in frame',
    src: '/img/featured-look.jpg',
    alt: 'Lookbook look 02 — inside the Chhayas Collection And Boutique showroom, Bhopal.',
    orientation: 'landscape',
    span: 'md:col-span-7',
  },
  {
    id: 'look-03',
    label: 'LOOK 03',
    caption: 'Champagne embroidery, close up',
    src: '/img/hero-detail.jpg',
    alt: 'Lookbook look 03 — detail of champagne embroidery on silk.',
    orientation: 'landscape',
    span: 'md:col-span-4',
    offset: 'md:mt-10',
  },
  {
    id: 'look-04',
    label: 'LOOK 04',
    caption: 'Evening, in chocolate',
    src: '/img/cat-party.jpg',
    alt: 'Lookbook look 04 — draped evening styling in deep chocolate tones.',
    orientation: 'portrait',
    span: 'md:col-span-3',
  },
  {
    id: 'look-05',
    label: 'LOOK 05',
    caption: 'Occasion, softened',
    src: '/img/cat-occasion.jpg',
    alt: 'Lookbook look 05 — ivory and beige occasion wear styling.',
    orientation: 'portrait',
    span: 'md:col-span-4',
    offset: 'md:mt-16',
  },
  {
    id: 'look-06',
    label: 'LOOK 06',
    caption: 'Festive, in warm light',
    src: '/img/cat-festive.jpg',
    alt: 'Lookbook look 06 — festive celebration styling in champagne beige.',
    orientation: 'portrait',
    span: 'md:col-span-5',
  },
];

/* ────────────────────────────────────────────────────────────
   PRODUCTS — 04 / FIND YOUR LOOK
   ⚠ DEMO PLACEHOLDERS. No real catalogue, product names or prices
   were supplied. Names below are style descriptors, `price` is left
   null and `availability` is never asserted as in-stock.
   Set `price` to a string (e.g. '₹ on request') only when confirmed.
   ──────────────────────────────────────────────────────────── */
export type Product = {
  id: string;
  name: string;
  category: 'new' | 'ethnic' | 'festive' | 'party' | 'occasion' | 'designer';
  description: string;
  /** Leave null until the boutique confirms pricing. */
  price: string | null;
  /** Never claim stock status without real inventory. */
  availability: string;
  image: string;
  alt: string;
};

export const productFilters: { id: 'all' | Product['category']; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'new', label: 'NEW' },
  { id: 'ethnic', label: 'ETHNIC' },
  { id: 'festive', label: 'FESTIVE' },
  { id: 'party', label: 'PARTY' },
  { id: 'occasion', label: 'OCCASION' },
  { id: 'designer', label: 'DESIGNER' },
];

export const products: Product[] = [
  {
    id: 'p-01',
    name: 'Style Ref. 01 — Rose Silk Kurta',
    category: 'ethnic',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/cat-ethnic.jpg',
    alt: 'Demo product — rose silk kurta styling, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-02',
    name: 'Style Ref. 02 — Champagne Festive Set',
    category: 'festive',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/cat-festive.jpg',
    alt: 'Demo product — champagne festive set styling, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-03',
    name: 'Style Ref. 03 — Evening Drape',
    category: 'party',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/cat-party.jpg',
    alt: 'Demo product — evening drape styling, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-04',
    name: 'Style Ref. 04 — Ivory Occasion Ensemble',
    category: 'occasion',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/cat-occasion.jpg',
    alt: 'Demo product — ivory occasion ensemble styling, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-05',
    name: 'Style Ref. 05 — Beige Fusion Co-ord',
    category: 'new',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/cat-new.jpg',
    alt: 'Demo product — beige fusion co-ord styling, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-06',
    name: 'Style Ref. 06 — Embroidered Plum Piece',
    category: 'designer',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/cat-designer.jpg',
    alt: 'Demo product — embroidered plum designer piece, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-07',
    name: 'Style Ref. 07 — Rose Evening Look',
    category: 'party',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/hero-main.jpg',
    alt: 'Demo product — evening look styling, Chhayas Collection And Boutique.',
  },
  {
    id: 'p-08',
    name: 'Style Ref. 08 — Beige Celebration Drape',
    category: 'festive',
    description:
      'A demo catalogue entry. Replace with the real product name, fabric, work detail and sizing once the boutique shares its catalogue.',
    price: null,
    availability: 'Availability on enquiry',
    image: '/img/featured-look.jpg',
    alt: 'Demo product — beige celebration drape styling, Chhayas Collection And Boutique.',
  },
];

/* ────────────────────────────────────────────────────────────
   COPY — editable headings and section text
   ──────────────────────────────────────────────────────────── */
export const copy = {
  heroLabel: 'Chhayas Collection And Boutique • Bhopal',
  heroHeading: ['STYLE', 'THAT FEELS', 'LIKE YOU.'],
  heroBody:
    'Discover curated fashion and boutique collections at Chhayas Collection And Boutique, Ashoka Garden, Bhopal.',
  featuredHeading: 'A LOOK WORTH DISCOVERING',
  featuredBody:
    'Explore carefully selected boutique styles and discover a look that feels right for your next occasion.',
  aboutText:
    'A boutique destination in Ashoka Garden, Bhopal, bringing together a curated fashion experience for customers looking to discover their next favourite style.',
  enquiryHeading: 'FOUND SOMETHING YOU LIKE?',
  enquiryBody:
    'Have a particular design or collection in mind? Send us your enquiry and connect directly with the boutique.',
  ctaHeading: 'READY TO DISCOVER YOUR NEXT LOOK?',
} as const;

/* ────────────────────────────────────────────────────────────
   ⚠ VERIFICATION CHECKLIST — do not publish until resolved
   ──────────────────────────────────────────────────────────── */
export const verificationChecklist = [
  'Instagram / social profile URL',
  'Opening hours',
  'Actual product categories',
  'Product catalogue',
  'Prices',
  'Inventory',
  'Delivery',
  'Tailoring / customization',
  'Appointment availability',
  'Customer testimonials',
] as const;
