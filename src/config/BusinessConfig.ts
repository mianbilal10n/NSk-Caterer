export interface BusinessConfiguration {
  businessName: string;
  fullBrandName: string;
  displayPhone: string;
  internationalPhone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  callUrl: string;
  city: string;
  address: string;
  googleMapsQuery: string;
  instagram: string;
  instagramUrl: string;
  facebook: string;
  facebookUrl: string;
}

/**
 * SINGLE EDITABLE BUSINESS CONFIGURATION
 * Update optional fields (city, address, instagram, facebook) once verified.
 * Empty optional fields are automatically hidden across the website.
 */
export const BUSINESS_CONFIG: BusinessConfiguration = {
  businessName: 'NSK Caterers',
  fullBrandName: 'NSK Caterers & Event Planner',
  displayPhone: '0308 2038396',
  internationalPhone: '+92 308 2038396',
  whatsappNumber: '923082038396',
  whatsappUrl: 'https://wa.me/923082038396',
  callUrl: 'tel:+923082038396',
  city: '',
  address: '',
  googleMapsQuery: '',
  instagram: '',
  instagramUrl: '',
  facebook: '',
  facebookUrl: '',
};

/**
 * CENTRALIZED IMAGE ASSET REGISTRY
 * All image URLs are stored in this single editable configuration.
 */
export const SITE_IMAGES = {
  heroBuffet: '/src/assets/images/hero_royal_buffet_1796781802742.jpg',
  heroFeast: '/src/assets/images/hero_feast_presentation_1796781803045.jpg',
  bbqBiryani: '/src/assets/images/bbq_biryani_cuisine_1796781803084.jpg',
  royalDesserts: '/src/assets/images/royal_desserts_sweets_1796781804220.jpg',
  beforeHall: '/src/assets/images/empty_banquet_before_1796781804271.jpg',
  afterHall: '/src/assets/images/dressed_banquet_after_1796781805204.jpg',
} as const;

export interface ServiceConfig {
  id: string;
  image: string;
  objectPosition?: string;
  spanClass: string;
  plannerEventType: string;
}

export const SERVICES_CONFIG: ServiceConfig[] = [
  {
    id: 'wedding',
    image: SITE_IMAGES.afterHall,
    objectPosition: 'center center',
    spanClass: 'md:col-span-2 lg:col-span-2 lg:row-span-2',
    plannerEventType: 'Wedding',
  },
  {
    id: 'mehndiMayoun',
    image: SITE_IMAGES.heroFeast,
    objectPosition: 'center center',
    spanClass: 'md:col-span-1 lg:col-span-1',
    plannerEventType: 'Mehndi',
  },
  {
    id: 'nikkahWalima',
    image: SITE_IMAGES.heroBuffet,
    objectPosition: 'left center',
    spanClass: 'md:col-span-1 lg:col-span-1',
    plannerEventType: 'Walima',
  },
  {
    id: 'birthday',
    image: SITE_IMAGES.royalDesserts,
    objectPosition: 'center center',
    spanClass: 'md:col-span-1 lg:col-span-1',
    plannerEventType: 'Birthday',
  },
  {
    id: 'corporate',
    image: SITE_IMAGES.afterHall,
    objectPosition: 'right center',
    spanClass: 'md:col-span-1 lg:col-span-1',
    plannerEventType: 'Corporate Event',
  },
  {
    id: 'private',
    image: SITE_IMAGES.bbqBiryani,
    objectPosition: 'center center',
    spanClass: 'md:col-span-2 lg:col-span-2',
    plannerEventType: 'Private Gathering',
  },
  {
    id: 'buffet',
    image: SITE_IMAGES.heroBuffet,
    objectPosition: 'center bottom',
    spanClass: 'md:col-span-1 lg:col-span-2',
    plannerEventType: 'Wedding',
  },
  {
    id: 'presentation',
    image: SITE_IMAGES.heroFeast,
    objectPosition: 'center bottom',
    spanClass: 'md:col-span-1 lg:col-span-2',
    plannerEventType: 'Wedding',
  },
];

export interface FoodCategoryConfig {
  id: string;
  image: string;
  objectPosition?: string;
}

export const FOOD_CATEGORIES_CONFIG: FoodCategoryConfig[] = [
  { id: 'traditionalPakistani', image: SITE_IMAGES.heroFeast, objectPosition: 'center center' },
  { id: 'bbqGrill', image: SITE_IMAGES.bbqBiryani, objectPosition: 'right center' },
  { id: 'riceBiryani', image: SITE_IMAGES.bbqBiryani, objectPosition: 'left center' },
  { id: 'traditionalCurries', image: SITE_IMAGES.heroBuffet, objectPosition: 'center bottom' },
  { id: 'appetizersStarters', image: SITE_IMAGES.heroFeast, objectPosition: 'left bottom' },
  { id: 'dessertsSweets', image: SITE_IMAGES.royalDesserts, objectPosition: 'center center' },
  { id: 'beverages', image: SITE_IMAGES.afterHall, objectPosition: 'left center' },
];

export type GalleryCategoryKey =
  | 'all'
  | 'wedding'
  | 'mehndi'
  | 'mayoun'
  | 'walima'
  | 'buffet'
  | 'presentation'
  | 'desserts'
  | 'corporate';

export interface GalleryItemConfig {
  id: string;
  category: Exclude<GalleryCategoryKey, 'all'>;
  image: string;
  aspectClass: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS_CONFIG: GalleryItemConfig[] = [
  {
    id: 'g1',
    category: 'wedding',
    image: SITE_IMAGES.afterHall,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'g2',
    category: 'buffet',
    image: SITE_IMAGES.heroBuffet,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
  {
    id: 'g3',
    category: 'presentation',
    image: SITE_IMAGES.heroFeast,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'center center',
  },
  {
    id: 'g4',
    category: 'desserts',
    image: SITE_IMAGES.royalDesserts,
    aspectClass: 'aspect-square',
    objectPosition: 'center center',
  },
  {
    id: 'g5',
    category: 'walima',
    image: SITE_IMAGES.bbqBiryani,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'left center',
  },
  {
    id: 'g6',
    category: 'mehndi',
    image: SITE_IMAGES.heroFeast,
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'left center',
  },
  {
    id: 'g7',
    category: 'mayoun',
    image: SITE_IMAGES.royalDesserts,
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'right center',
  },
  {
    id: 'g8',
    category: 'corporate',
    image: SITE_IMAGES.heroBuffet,
    aspectClass: 'aspect-square',
    objectPosition: 'right center',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  eventType: string;
}

/**
 * Editable Client Testimonials.
 * Empty cards (empty quote or author) are automatically hidden until genuine reviews are added.
 */
export const TESTIMONIALS_CONFIG: TestimonialItem[] = [
  { id: 't1', quote: '', author: '', eventType: '' },
  { id: 't2', quote: '', author: '', eventType: '' },
  { id: 't3', quote: '', author: '', eventType: '' },
];

export const INSTAGRAM_TILES_CONFIG: { id: string; image: string; alt: string }[] = [
  { id: 'ig1', image: SITE_IMAGES.heroBuffet, alt: 'Royal golden buffet station presentation' },
  { id: 'ig2', image: SITE_IMAGES.heroFeast, alt: 'Candlelit wedding banquet table with gold cloches' },
  { id: 'ig3', image: SITE_IMAGES.bbqBiryani, alt: 'Saffron biryani and grilled platter styling' },
  { id: 'ig4', image: SITE_IMAGES.royalDesserts, alt: 'Tiered wedding dessert display with gold accents' },
  { id: 'ig5', image: SITE_IMAGES.afterHall, alt: 'Grand reception hall floral and gold decor' },
];
