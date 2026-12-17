// Plain data only: scripts/screenshot-themes.mjs reads this file too.

export const themeCategories = [
  'Clothing',
  'Jewelry',
  'Cosmetics',
  'Streetwear',
  'Handmade',
  'Mixed',
] as const;

export type ThemeCategory = (typeof themeCategories)[number];

export interface StoreTheme {
  /** Also the screenshot file name: src/assets/themes/<id>.webp */
  id: string;
  name: string;
  niche: string;
  category: ThemeCategory;
  features: [string, string, string];
  /**
   * Where the demo store itself is: its folder in public/ (/demos/noor/), or a
   * full URL (https://noor.demo.getapnastore.com). See docs/DEMOS.md.
   * Visitors see it at /demo/<id>/, with the ApnaStore bar on top.
   */
  demoUrl: string;
}

export const themes: StoreTheme[] = [
  {
    id: 'noor',
    name: 'Noor',
    niche: 'Clothing and fashion',
    category: 'Clothing',
    features: ['Stitched or unstitched choice', 'Size guide', 'Large photos, calm layout'],
    demoUrl: '/demos/noor/',
  },
  {
    id: 'zewar',
    name: 'Zewar',
    niche: 'Jewelry and accessories',
    category: 'Jewelry',
    features: ['Close-up square photos', 'Shop by occasion', 'Gift wrap with a note'],
    demoUrl: '/demos/zewar/',
  },
  {
    id: 'glow',
    name: 'Glow',
    niche: 'Cosmetics and skincare',
    category: 'Cosmetics',
    features: ['Shade swatches', 'Shop by concern', 'Bundle deals'],
    demoUrl: '/demos/glow/',
  },
  {
    id: 'drop',
    name: 'Drop',
    niche: 'Streetwear and shoes',
    category: 'Streetwear',
    features: ['Drop countdown', 'Big size grid', 'Sold-out sizes shown clearly'],
    demoUrl: '/demos/drop/',
  },
  {
    id: 'bazaar',
    name: 'Bazaar',
    niche: 'Deals and mixed catalogue',
    category: 'Mixed',
    features: ['Search on every screen', 'Flash sale timer', 'Price filter'],
    demoUrl: '/demos/bazaar/',
  },
  {
    id: 'haath',
    name: 'Haath',
    niche: 'Handmade and artisan',
    category: 'Handmade',
    features: ['Made to order', 'Personalisation', 'Your maker story'],
    demoUrl: '/demos/haath/',
  },
];
