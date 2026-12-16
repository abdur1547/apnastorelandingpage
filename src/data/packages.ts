import { formatPKR } from '../lib/format';
import { ordersInSheet, site } from './site';

export type PackageId = 'starter' | 'business' | 'premium';

/** true / false show a tick / cross in the comparison table. */
export type CellValue = string | boolean;

export interface StorePackage {
  id: PackageId;
  name: string;
  /** One-time price in PKR */
  price: number;
  /** Replaces `price` while site.introSpotsLeft is above 0 */
  introPrice?: number;
  popular?: boolean;
  bestFor: string;
  /** Six key items on the pricing card */
  highlights: [string, string, string, string, string, string];
  /** Working days. The delivery time is the sum of the three. */
  timeline: { build: number; review: number; handover: number };
  supportDays: number;
  /** true: connecting the customer's own domain costs nothing extra */
  domainIncluded: boolean;
  /** Rest of the comparison table; the labels are in `compareRows` */
  details: {
    theme: CellValue;
    logo: CellValue;
    colours: CellValue;
    banner: CellValue;
    cod: CellValue;
    whatsapp: CellValue;
    emails: CellValue;
    sheet: CellValue;
    uploads: CellValue;
    variants: CellValue;
    pages: CellValue;
    address: CellValue;
    training: CellValue;
    revisions: CellValue;
    replyTime: CellValue;
  };
}

export const packages: StorePackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 25_000,
    bestFor: 'New sellers, small catalogue',
    highlights: [
      'Any 1 of our 6 designs',
      'COD checkout and WhatsApp orders',
      ordersInSheet ? 'Orders in your email and Google Sheet' : 'Products managed from your Google Sheet',
      '15 products uploaded for you',
      'Free yourstore.pages.dev address',
      '1 revision round',
    ],
    timeline: { build: 3, review: 1, handover: 1 },
    supportDays: 30,
    domainIncluded: false,
    details: {
      theme: '1 of 6',
      logo: true,
      colours: "Theme's ready colour options",
      banner: 'Made from your photos',
      cod: true,
      whatsapp: true,
      emails: true,
      sheet: true,
      uploads: '15',
      variants: true,
      pages: 'Contact, Return policy',
      address: 'yourstore.pages.dev',
      training: '20-min recorded video guide',
      revisions: '1',
      replyTime: 'Within 2 working days',
    },
  },
  {
    id: 'business',
    name: 'Business',
    price: 40_000,
    introPrice: 30_000,
    popular: true,
    bestFor: 'Growing Insta brands',
    highlights: [
      'Everything in Starter',
      'Your exact brand colours and fonts',
      'Your own domain connected',
      '50 products uploaded for you',
      'About, FAQ and Size guide pages',
      '2 revision rounds',
    ],
    timeline: { build: 4, review: 2, handover: 1 },
    supportDays: 60,
    domainIncluded: true,
    details: {
      theme: '1 of 6',
      logo: true,
      colours: 'Your exact brand colours and fonts',
      banner: 'Designed with your offer text',
      cod: true,
      whatsapp: true,
      emails: true,
      sheet: true,
      uploads: '50',
      variants: true,
      pages: '+ About, FAQ, Size guide',
      address: 'Your own domain connected',
      training: '30-min live call + video',
      revisions: '2',
      replyTime: 'Within 1 working day',
    },
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 70_000,
    bestFor: 'Established brands, big catalogue',
    highlights: [
      'Everything in Business',
      'Up to 3 custom sections',
      'Seasonal banners (Eid, Sale)',
      '120 products uploaded for you',
      '60-min live training and written guide',
      '3 revision rounds',
    ],
    timeline: { build: 8, review: 3, handover: 1 },
    supportDays: 90,
    domainIncluded: true,
    details: {
      theme: '1 of 6',
      logo: true,
      colours: 'Your exact brand colours and fonts',
      banner: 'Designed with offer text, plus seasonal versions (Eid, Sale)',
      cod: true,
      whatsapp: true,
      emails: true,
      sheet: true,
      uploads: '120',
      variants: true,
      pages: '+ up to 3 custom sections (lookbook, custom order form, bundles)',
      address: 'Your own domain connected',
      training: '60-min live call + video + written guide',
      revisions: '3',
      replyTime: 'Same day',
    },
  },
];

export const introActive = site.introSpotsLeft > 0;

export const currentPrice = (pkg: StorePackage) =>
  introActive && pkg.introPrice ? pkg.introPrice : pkg.price;

export const deliveryDays = ({ timeline }: StorePackage) =>
  timeline.build + timeline.review + timeline.handover;

export interface CompareRow {
  label: string;
  /** Adds a * that links to the definitions */
  defined?: boolean;
  value: (pkg: StorePackage) => CellValue;
}

const detail = (key: keyof StorePackage['details']) => (pkg: StorePackage) => pkg.details[key];

export const compareRows: CompareRow[] = [
  {
    label: 'Price (one-time)',
    value: (pkg) =>
      introActive && pkg.introPrice
        ? `${formatPKR(pkg.price)} (intro ${formatPKR(pkg.introPrice)})`
        : formatPKR(pkg.price),
  },
  { label: 'Best for', value: (pkg) => pkg.bestFor },
  { label: 'Theme', value: detail('theme') },
  { label: 'Your logo', value: detail('logo') },
  { label: 'Colours', value: detail('colours') },
  { label: 'Home banner', value: detail('banner') },
  { label: 'COD checkout', value: detail('cod') },
  { label: 'WhatsApp order button', value: detail('whatsapp') },
  { label: 'Order emails (you and customer)', value: detail('emails') },
  { label: ordersInSheet ? 'Google Sheet for products and orders' : 'Google Sheet for products', value: detail('sheet') },
  { label: 'Products we upload for you', value: detail('uploads') },
  { label: 'Sizes and colours (variants)', value: detail('variants') },
  { label: 'Extra pages', value: detail('pages') },
  { label: 'Web address', value: detail('address') },
  { label: 'Training', value: detail('training') },
  { label: 'Revision rounds', defined: true, value: detail('revisions') },
  { label: 'Delivery', defined: true, value: (pkg) => `${deliveryDays(pkg)} working days` },
  { label: 'Free support after delivery', defined: true, value: (pkg) => `${pkg.supportDays} days` },
  { label: 'Support reply time', value: detail('replyTime') },
];

export const compareNote =
  'No product limit. Add as many products as you like yourself from the Google Sheet.';
