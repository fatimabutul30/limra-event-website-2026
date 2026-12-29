/**
 * Centralized business, contact, image, product, service, and portfolio configuration
 * for LIMRA – Event Lighting & Decoration.
 *
 * Update contact numbers, social media URLs, and replace sample photographs below
 * with your own assets whenever ready.
 */

export const SITE_CONFIG = {
  businessName: 'LIMRA',
  businessCategory: 'Event Lighting & Decoration',
  fullTitle: 'LIMRA – Event Lighting & Decoration',
  tagline: 'Illuminate Every Celebration.',
  ownerName: 'Syed Hasham',
  location: 'Sangareddy, Telangana, India',

  /**
   * Editable contact details.
   * Set `isPhoneConfigured` / `isWhatsAppConfigured` to `true` once real numbers are entered.
   * Keep `whatsappDigits` in international format without `+` or spaces (e.g. "919876543210").
   */
  contact: {
    isPhoneConfigured: false,
    phoneDisplay: '',
    phoneHref: '',

    isWhatsAppConfigured: true,
    whatsappDisplay: '+91 99857 55385',
    whatsappDigits: '919985755385',
    defaultWhatsAppMessage:
      'Hello LIMRA, I am interested in your event lighting and decoration products. Please share more details.',
  },

  /**
   * Leave `url` empty until your official account link is ready.
   * Empty entries are shown as unlinked placeholders so no fake accounts are invented.
   */
  socialLinks: [
    { label: 'Instagram', url: '' },
    { label: 'Facebook', url: '' },
    { label: 'YouTube', url: '' },
  ],
};

/**
 * Generated sample images stored in /src/assets/images/.
 * Replace any path below with your own photograph (e.g. "/images/my-event.jpg") to update the site.
 */
export const MEDIA_ASSETS = {
  heroStage: '/src/assets/images/hero_limra_wedding_stage_1798547319573.jpg',
  eventLighting: '/src/assets/images/product_pro_event_lighting_1798547317648.jpg',
  decorativeLighting: '/src/assets/images/product_decorative_lighting_1798547317538.jpg',
  chandeliers: '/src/assets/images/product_crystal_chandeliers_1798547319205.jpg',
  cooling: '/src/assets/images/product_event_cooling_1798547319440.jpg',
  eventDecoration: '/src/assets/images/product_event_decoration_1798547320832.jpg',
};

export interface ProductCategory {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'professional-event-lighting',
    code: '01',
    name: 'Professional Event Lighting',
    shortName: 'Event Lighting',
    description:
      'Dynamic stage beams, architectural wash fixtures, and full lighting rigs engineered to shape mood and spotlight every key moment.',
    image: MEDIA_ASSETS.eventLighting,
    imageAlt: 'Professional moving head and beam lighting trusses illuminating a grand banquet hall',
    items: [
      'Moving Head Lights',
      'Beam Lights',
      'LED Par Lights',
      'Stage Lights',
      'RGB Lights',
      'LED Lighting Systems',
      'Disco Lights',
      'Decorative Stage Lights',
      'Outdoor Event Lights',
      'Wedding Lighting Systems',
      'Special Effect Lights',
    ],
  },
  {
    id: 'decorative-lighting',
    code: '02',
    name: 'Decorative Lighting',
    shortName: 'Decorative Lights',
    description:
      'Warm ambient glows, crisp white accents, fairy canopies, and hanging lanterns designed to bring intimacy and radiance to indoor and outdoor venues.',
    image: MEDIA_ASSETS.decorativeLighting,
    imageAlt: 'Warm golden fairy lights, string lights, and hanging brass lanterns across an evening venue',
    items: [
      'Warm Lights',
      'Cool White Lights',
      'Fairy Lights',
      'String Lights',
      'Hanging Lights',
      'Decorative LED Lights',
      'Wedding Decorative Lights',
      'Entrance Lighting',
      'Ceiling Decorative Lights',
      'Ambient Lighting',
    ],
  },
  {
    id: 'chandeliers-jhumars',
    code: '03',
    name: 'Premium Jhumars & Chandeliers',
    shortName: 'Jhumars & Chandeliers',
    description:
      'Statement crystal chandeliers and ornate traditional jhumars suspended to crown wedding stages, ceilings, and grand entrances.',
    image: MEDIA_ASSETS.chandeliers,
    imageAlt: 'Tiered crystal chandeliers and traditional gold jhumars hanging beneath draped charcoal silk',
    items: [
      'Crystal Chandeliers',
      'Luxury Chandeliers',
      'Traditional Jhumars',
      'Decorative Jhumars',
      'Hanging Crystal Lights',
      'Wedding Stage Chandeliers',
      'Grand Entrance Chandeliers',
      'Decorative Ceiling Chandeliers',
    ],
  },
  {
    id: 'cooling-equipment',
    code: '04',
    name: 'Cooling Equipment',
    shortName: 'Cooling Equipment',
    description:
      'Dependable air coolers and event cooling units suited for maintaining guest comfort across gatherings and outdoor pavilions.',
    image: MEDIA_ASSETS.cooling,
    imageAlt: 'Modern commercial event air coolers arranged neatly along an evening wedding pavilion',
    items: [
      'Air Coolers',
      'Event Cooling Equipment',
      'Cooling Solutions for Functions',
      'Other Event Cooling Equipment',
    ],
  },
  {
    id: 'event-decoration-products',
    code: '05',
    name: 'Event Decoration Products',
    shortName: 'Decoration Products',
    description:
      'Sculptural arches, floral accents, hanging installations, and stage dressing elements crafted to complete cohesive event environments.',
    image: MEDIA_ASSETS.eventDecoration,
    imageAlt: 'Sculptural gold wedding arches, floral garlands, silk drapes, and brass lanterns',
    items: [
      'Wedding Decorative Items',
      'Stage Decoration Elements',
      'Entrance Decoration Items',
      'Hanging Decorations',
      'Decorative Structures',
      'Floral Decoration Elements',
      'Special Occasion Decorations',
    ],
  },
];

export type ServiceMotif =
  | 'haldi'
  | 'mehendi'
  | 'birthday'
  | 'corporate'
  | 'engagement'
  | 'special';

export interface EventService {
  id: string;
  number: string;
  name: string;
  eventType: string;
  description: string;
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  motif?: ServiceMotif;
  featured?: boolean;
}

export const EVENT_SERVICES: EventService[] = [
  {
    id: 'wedding-decoration',
    number: '01',
    name: 'Wedding Decoration',
    eventType: 'Wedding',
    description:
      'Complete wedding ambiance uniting layered floral arches, chandelier crowns, stage seating framing, and warm evening illumination.',
    image: MEDIA_ASSETS.heroStage,
    imageAlt: 'Grand wedding stage with crystal chandeliers and floral arches',
    objectPosition: 'center center',
    featured: true,
  },
  {
    id: 'reception-decoration',
    number: '02',
    name: 'Reception Decoration',
    eventType: 'Reception',
    description:
      'Polished evening settings anchored by charcoal-and-gold drapery, dramatic beam lighting, and refined crystal accents.',
    image: MEDIA_ASSETS.chandeliers,
    imageAlt: 'Chandeliers framing an elegant evening reception ceiling',
    objectPosition: 'center top',
    featured: true,
  },
  {
    id: 'engagement-decoration',
    number: '03',
    name: 'Engagement Decoration',
    eventType: 'Engagement',
    description:
      'Intimate, luminous stage backdrops and floral detailing designed to highlight ring ceremonies and family portraits.',
    motif: 'engagement',
  },
  {
    id: 'birthday-party-decoration',
    number: '04',
    name: 'Birthday Party Decoration',
    eventType: 'Birthday Party',
    description:
      'Vibrant, tailored backdrops, warm string accents, and expressive lighting arrangements for milestone celebrations.',
    motif: 'birthday',
  },
  {
    id: 'stage-decoration',
    number: '05',
    name: 'Stage Decoration',
    eventType: 'Stage Setup',
    description:
      'Architectural multi-layered stage setups paired with uplighting, silk draping, and centerpiece chandelier suspension.',
    image: MEDIA_ASSETS.eventDecoration,
    imageAlt: 'Architectural wedding stage with geometric gold arches and ivory flowers',
    objectPosition: 'right center',
  },
  {
    id: 'floral-decoration',
    number: '06',
    name: 'Floral Decoration',
    eventType: 'Wedding',
    description:
      'Fresh and decorative floral garlands, archway accents, and stage edge arrangements composed for balanced symmetry.',
    image: MEDIA_ASSETS.eventDecoration,
    imageAlt: 'Ivory roses and floral garlands framing brass lanterns and arches',
    objectPosition: 'left top',
  },
  {
    id: 'grand-entrance-decoration',
    number: '07',
    name: 'Grand Entrance Decoration',
    eventType: 'Wedding',
    description:
      'Welcoming arrival walkways dressed with lit arches, brass lanterns, fairy light canopies, and signature focal chandeliers.',
    image: MEDIA_ASSETS.decorativeLighting,
    imageAlt: 'Illuminated entrance archway with hanging lanterns and fairy lights',
    objectPosition: 'center bottom',
  },
  {
    id: 'haldi-decoration',
    number: '08',
    name: 'Haldi Decoration',
    eventType: 'Haldi',
    description:
      'Sunlit golden palettes, marigold-inspired floral styling, and cheerful daytime draping tailored for Haldi traditions.',
    motif: 'haldi',
  },
  {
    id: 'mehendi-decoration',
    number: '09',
    name: 'Mehendi Decoration',
    eventType: 'Mehendi',
    description:
      'Lush botanical tones, hanging lanterns, and festive fabric canopies creating a warm and welcoming Mehendi atmosphere.',
    motif: 'mehendi',
  },
  {
    id: 'outdoor-event-decoration',
    number: '10',
    name: 'Outdoor Event Decoration',
    eventType: 'Outdoor Event',
    description:
      'Open-air lighting canopies, pathway lanterns, perimeter uplights, and comfortable cooling placements for evening lawns.',
    image: MEDIA_ASSETS.cooling,
    imageAlt: 'Evening outdoor pavilion with warm string lights and cooling units',
    objectPosition: 'center center',
  },
  {
    id: 'corporate-event-decoration',
    number: '11',
    name: 'Corporate Event Decoration',
    eventType: 'Corporate Event',
    description:
      'Composed, disciplined stage lighting, crisp warm-white wash setups, and refined backdrops for formal gatherings.',
    motif: 'corporate',
  },
  {
    id: 'complete-event-lighting-arrangements',
    number: '12',
    name: 'Complete Event Lighting Arrangements',
    eventType: 'Lighting Setup',
    description:
      'Full-venue lighting coordination combining moving heads, beams, LED par washes, fairy canopies, and decorative chandeliers.',
    image: MEDIA_ASSETS.eventLighting,
    imageAlt: 'Full hall lighting arrangement with warm amber stage beams',
    objectPosition: 'center center',
  },
  {
    id: 'special-occasion-decoration',
    number: '13',
    name: 'Special Occasion Decoration',
    eventType: 'Special Occasion',
    description:
      'Thoughtfully styled lighting and decorative setups tailored for family gatherings, anniversaries, and private functions.',
    motif: 'special',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Weddings',
  'Receptions',
  'Stage Decorations',
  'Lighting Arrangements',
  'Chandeliers & Jhumars',
  'Outdoor Decorations',
  'Birthday Events',
  'Entrance Decorations',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  isSample: true;
  span?: 'wide' | 'normal';
}

/**
 * Sample inspiration gallery. Replace `image` paths with your own actual LIMRA event photos
 * and update titles/descriptions as your portfolio grows.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sample-wedding-chandelier-stage',
    title: 'Grand Crystal Canopy Stage',
    category: 'Weddings',
    description: 'Sample concept illustrating suspended chandeliers, ivory floral arches, and warm amber stage wash.',
    image: MEDIA_ASSETS.heroStage,
    imageAlt: 'Sample wedding stage inspiration with crystal chandeliers and floral arches',
    objectPosition: 'center center',
    isSample: true,
    span: 'wide',
  },
  {
    id: 'sample-chandeliers-detail',
    title: 'Tiered Jhumars & Silk Draping',
    category: 'Chandeliers & Jhumars',
    description: 'Sample concept pairing ornate traditional jhumars with charcoal ceiling drapes.',
    image: MEDIA_ASSETS.chandeliers,
    imageAlt: 'Sample chandelier and jhumar ceiling arrangement inspiration',
    objectPosition: 'center center',
    isSample: true,
  },
  {
    id: 'sample-beam-lighting',
    title: 'Architectural Stage Beams',
    category: 'Lighting Arrangements',
    description: 'Sample lighting rig concept demonstrating moving head beams and balanced hall wash.',
    image: MEDIA_ASSETS.eventLighting,
    imageAlt: 'Sample banquet hall moving head beam lighting concept',
    objectPosition: 'center center',
    isSample: true,
  },
  {
    id: 'sample-entrance-canopy',
    title: 'Lantern & Fairy Light Walkway',
    category: 'Entrance Decorations',
    description: 'Sample entrance concept featuring overhead string lights and warm brass floor lanterns.',
    image: MEDIA_ASSETS.decorativeLighting,
    imageAlt: 'Sample grand entrance walkway with hanging lanterns and fairy lights',
    objectPosition: 'center center',
    isSample: true,
    span: 'wide',
  },
  {
    id: 'sample-stage-arches',
    title: 'Sculpted Gold Floral Arches',
    category: 'Stage Decorations',
    description: 'Sample stage design uniting geometric metallic arches, draped champagne fabric, and floral runners.',
    image: MEDIA_ASSETS.eventDecoration,
    imageAlt: 'Sample wedding stage arches with ivory flowers and lanterns',
    objectPosition: 'right center',
    isSample: true,
  },
  {
    id: 'sample-outdoor-pavilion',
    title: 'Evening Pavilion & Cooling',
    category: 'Outdoor Decorations',
    description: 'Sample outdoor gathering setup combining warm overhead bulb strings with perimeter air cooling.',
    image: MEDIA_ASSETS.cooling,
    imageAlt: 'Sample outdoor evening pavilion with ambient lighting and air coolers',
    objectPosition: 'center center',
    isSample: true,
  },
  {
    id: 'sample-reception-glow',
    title: 'Evening Reception Ambience',
    category: 'Receptions',
    description: 'Sample reception visual highlighting soft candlelight warmth, dark velvet backdrop depth, and gold accents.',
    image: MEDIA_ASSETS.heroStage,
    imageAlt: 'Sample evening reception stage with warm candlelight and chandeliers',
    objectPosition: 'left bottom',
    isSample: true,
  },
  {
    id: 'sample-birthday-lighting',
    title: 'Warm Festive Overhead Glow',
    category: 'Birthday Events',
    description: 'Sample celebratory lighting mood ideal for intimate evening birthday dinners and milestone parties.',
    image: MEDIA_ASSETS.decorativeLighting,
    imageAlt: 'Sample festive warm lighting setup for evening birthday celebrations',
    objectPosition: 'center top',
    isSample: true,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Wide Range of Event Lighting',
    description:
      'Moving head lights, beam lights, LED par systems, RGB setups, and outdoor lighting suited for varied celebration scales.',
  },
  {
    number: '02',
    title: 'Decorative Lighting Collections',
    description:
      'Warm lights, cool white accents, fairy canopies, string lights, and hanging fixtures curated for atmosphere.',
  },
  {
    number: '03',
    title: 'Premium Chandeliers & Jhumars',
    description:
      'Crystal chandeliers and traditional jhumars that anchor wedding stages, grand entrances, and draped ceilings.',
  },
  {
    number: '04',
    title: 'Event Cooling Equipment',
    description:
      'Air coolers and practical cooling equipment available to keep guests comfortable during gatherings and functions.',
  },
  {
    number: '05',
    title: 'Creative Decoration Solutions',
    description:
      'Coordinated backdrops, sculptural arches, silk draping, floral elements, and entrance arrangements.',
  },
  {
    number: '06',
    title: 'Options for Every Celebration',
    description:
      'Adaptable selections tailored to weddings, receptions, engagements, birthdays, Haldi, Mehendi, and formal functions.',
  },
  {
    number: '07',
    title: 'Attention to Presentation',
    description:
      'Thoughtful placement, balanced colour temperature, and cohesive visual styling across every visible corner.',
  },
  {
    number: '08',
    title: 'Lighting & Decor in One Place',
    description:
      'Source event lighting, decorative fixtures, chandeliers, cooling units, and decoration arrangements through one enquiry.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Explore',
    description: 'Browse our lighting equipment, chandeliers, cooling units, and complete decoration services.',
  },
  {
    number: '02',
    title: 'Select',
    description: 'Choose the lighting styles, decorative items, and event setups that match your occasion.',
  },
  {
    number: '03',
    title: 'Enquire',
    description: 'Contact LIMRA with your event date, product selections, and venue requirements.',
  },
  {
    number: '04',
    title: 'Celebrate',
    description: 'Let us help prepare a luminous, thoughtfully styled space for your celebration.',
  },
];

export const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Reception',
  'Engagement',
  'Birthday Party',
  'Haldi',
  'Mehendi',
  'Outdoor Event',
  'Corporate Event',
  'Stage Setup',
  'Lighting Setup',
  'Special Occasion',
];

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encoded}`;
}
