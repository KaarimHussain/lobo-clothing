/** 'unisex' products show under both Men and Women. */
export type Category = 'men' | 'women' | 'unisex';

export type Product = {
  id: string;
  name: string;
  /** What the customer pays. */
  price: number;
  /** Full price before discount, shown struck through. */
  compareAt?: number;
  image: string;
  /** Gallery: front, back, then on-model. The second image shows on hover. */
  images: { src: string; label: string }[];
  color: string;
  swatch: string;
  category: Category;
  type: string;
  isNew?: boolean;
  inStock: boolean;
  description: string;
};

const varsityCopy =
  'A classic varsity jacket with contrast cream sleeves, a striped rib collar, cuffs and hem, a snap-button front and the LOBO wolf on the chest.';

const jeansCopy =
  'High-waisted wide-leg jeans with a relaxed, full-length leg, classic five-pocket styling and a button-and-zip front. Easy to dress up or down.';

const jeansImages = (colour: string) => [
  { src: `/images/wide-leg-jeans-${colour}-front.jpg`, label: 'Front' },
  { src: `/images/wide-leg-jeans-${colour}-back.jpg`, label: 'Back' },
  { src: `/images/wide-leg-jeans-${colour}-model.jpg`, label: 'On model' },
];

const hoodieCopy =
  'A unisex pullover hoodie with a relaxed fit, a hood with drawcords, a front kangaroo pocket, ribbed cuffs and hem, and a small LOBO label on the chest. Made for him and her.';

const hoodieImages = (colour: string) => [
  { src: `/images/hoodie-${colour}-front.jpg`, label: 'Front' },
  { src: `/images/hoodie-${colour}-back.jpg`, label: 'Back' },
  { src: `/images/hoodie-${colour}-him.jpg`, label: 'On him' },
  { src: `/images/hoodie-${colour}-her.jpg`, label: 'On her' },
];

const hoodie = (colour: string, name: string, swatch: string): Product => ({
  id: `hoodie-${colour}`, name: `Unisex Hoodie — ${name}`, price: 1650, image: `/images/hoodie-${colour}-front.jpg`, images: hoodieImages(colour),
  color: name, swatch, category: 'unisex', type: 'Hoodies', isNew: true, inStock: true, description: hoodieCopy,
});

const trackCopy =
  'Unisex wide-leg track pants with two white stripes down each side, an elastic waistband with a white drawcord and side pockets. A relaxed, full-length fit for him and her.';

const trackPants = (colour: string, name: string, swatch: string): Product => ({
  id: `track-pants-${colour}`, name: `Striped Track Pants — ${name}`, price: 1600, image: `/images/track-pants-${colour}-front.jpg`,
  images: [
    { src: `/images/track-pants-${colour}-front.jpg`, label: 'Front' },
    { src: `/images/track-pants-${colour}-back.jpg`, label: 'Back' },
    { src: `/images/track-pants-${colour}-him.jpg`, label: 'On him' },
    { src: `/images/track-pants-${colour}-her.jpg`, label: 'On her' },
  ],
  color: `${name} / White stripes`, swatch, category: 'unisex', type: 'Trousers', isNew: true, inStock: true, description: trackCopy,
});

const varsityImages = (colour: string) => [
  { src: `/images/varsity-${colour}-front.jpg`, label: 'Front' },
  { src: `/images/varsity-${colour}-back.jpg`, label: 'Back' },
  { src: `/images/varsity-${colour}-model.jpg`, label: 'On model' },
];

export const catalog: Product[] = [
  { id: 'varsity-jacket-black', name: 'Varsity Jacket — Black', price: 1999, compareAt: 2500, image: '/images/varsity-black-front.jpg', images: varsityImages('black'), color: 'Black / Cream', swatch: '#151515', category: 'men', type: 'Varsity Jackets', isNew: true, inStock: true, description: varsityCopy },
  { id: 'varsity-jacket-forest-green', name: 'Varsity Jacket — Forest Green', price: 1999, compareAt: 2500, image: '/images/varsity-green-front.jpg', images: varsityImages('green'), color: 'Forest Green / Cream', swatch: '#1f5a36', category: 'men', type: 'Varsity Jackets', isNew: true, inStock: true, description: varsityCopy },
  { id: 'varsity-jacket-chocolate-brown', name: 'Varsity Jacket — Chocolate Brown', price: 1999, compareAt: 2500, image: '/images/varsity-brown-front.jpg', images: varsityImages('brown'), color: 'Chocolate Brown / Cream', swatch: '#5a2f1c', category: 'men', type: 'Varsity Jackets', isNew: true, inStock: true, description: varsityCopy },
  {
    id: 'flame-trousers-cream', name: 'Flame Print Trousers — Cream', price: 1600, compareAt: 2133,
    image: '/images/flame-trousers-cream-front.jpg',
    images: [
      { src: '/images/flame-trousers-cream-front.jpg', label: 'Front' },
      { src: '/images/flame-trousers-cream-back.jpg', label: 'Back' },
      { src: '/images/flame-trousers-cream-model.jpg', label: 'On model' },
    ],
    color: 'Cream / Black print', swatch: '#efe6d2', category: 'men', type: 'Trousers', isNew: true, inStock: true,
    description: 'Relaxed straight-leg cream trousers in soft fleece with a bold black tribal flame print on both legs, an elastic drawstring waist, side pockets and the LOBO tag at the front.',
  },
  { id: 'wide-leg-jeans-black', name: 'Wide-Leg Jeans — Black', price: 2199, compareAt: 2932, image: '/images/wide-leg-jeans-black-front.jpg', images: jeansImages('black'), color: 'Black', swatch: '#1a1a1a', category: 'women', type: 'Jeans', isNew: true, inStock: true, description: jeansCopy },
  { id: 'wide-leg-jeans-light-blue', name: 'Wide-Leg Jeans — Light Blue', price: 2199, compareAt: 2932, image: '/images/wide-leg-jeans-light-blue-front.jpg', images: jeansImages('light-blue'), color: 'Light Blue', swatch: '#9fbad6', category: 'women', type: 'Jeans', isNew: true, inStock: true, description: jeansCopy },
  trackPants('black', 'Black', '#141414'),
  trackPants('navy', 'Navy', '#1b2444'),
  hoodie('black', 'Black', '#161616'),
  hoodie('forest-green', 'Forest Green', '#1f4f2c'),
  hoodie('navy', 'Navy', '#1c2747'),
  hoodie('maroon', 'Maroon', '#7a1626'),
];

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New in' },
  { key: 'jackets', label: 'Jackets' },
  { key: 'trousers', label: 'Trousers' },
  { key: 'jeans', label: 'Jeans' },
  { key: 'hoodies', label: 'Hoodies' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
] as const;

export type FilterKey = (typeof filters)[number]['key'];

export function matchesFilter(product: Product, filter: string) {
  if (filter === 'new') return !!product.isNew;
  if (filter === 'jackets') return product.type === 'Varsity Jackets';
  if (filter === 'trousers') return product.type === 'Trousers';
  if (filter === 'jeans') return product.type === 'Jeans';
  if (filter === 'hoodies') return product.type === 'Hoodies';
  if (filter === 'men' || filter === 'women') return product.category === filter || product.category === 'unisex';
  return true;
}

export const money = (n: number) => `Rs. ${n.toLocaleString('en-PK')}`;

/** Percentage off, worked out from the two prices so the badge is always accurate. */
export const discountPercent = (p: Product) => (p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0);
