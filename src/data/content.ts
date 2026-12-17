import { domainCost } from './addons';
import { ordersInSheet } from './site';

/** Headings and text of the sections that have no data file of their own. */

export interface Heading {
  text: string;
  /** Marks Roman Urdu, so screen readers don't read it as English */
  urdu?: boolean;
  intro?: string;
}

export interface IconItem {
  /** Lucide icon name: https://lucide.dev/icons */
  icon: string;
  title: string;
  text?: string;
}

export const nav = [
  { label: 'Themes', href: '#themes' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
];

export const hero = {
  label: 'For Instagram, Facebook and WhatsApp sellers',
  /** Two lines; the second one is in saffron */
  title: ['Apni dukaan,', 'apni website.'],
  text: `A professional online store with Cash on Delivery checkout. Change a price or add a product in your Google Sheet, and your website updates by itself. Orders land in your email${ordersInSheet ? ' and Sheet' : ''}. Pay once, no monthly fees.`,
  primary: 'Get a free demo with your products',
  secondary: 'See store designs',
  chips: ['COD ready', 'No monthly fee', 'Live in 5 days', 'You own it'],
  /** Theme shown on the phone */
  themeId: 'noor',
  order: { title: 'New order', detail: 'Rs 4,500 · COD' },
};

export const problem = {
  heading: { text: 'DMs mein orders kho jaate hain?', urdu: true } satisfies Heading,
  rows: [
    { pain: '"Price?" asked 50 times a day', fix: 'Every product shows price, sizes and photos' },
    {
      pain: 'Orders lost between chats',
      fix: ordersInSheet
        ? 'Each order saved in your Google Sheet, with an email to you'
        : 'Every order comes to your email, with all its details',
    },
    { pain: "Customers unsure you're genuine", fix: 'Your own branded website builds trust' },
  ],
};

export const features = {
  heading: { text: "Everything a COD seller needs. Nothing you don't." } satisfies Heading,
  items: [
    { icon: 'store', title: 'Your own branded store', text: 'Fast, even on mobile data.' },
    { icon: 'shirt', title: 'Categories, sizes and colours', text: 'Customers find the right piece without asking.' },
    { icon: 'shopping-cart', title: 'Cart and COD checkout', text: 'An order takes under a minute.' },
    { icon: 'mail-check', title: 'Order emails', text: 'One to you and one to your customer.' },
    { icon: 'file-spreadsheet', title: 'Managed from Google Sheets', text: 'Change products and prices in a simple sheet.' },
    { icon: 'message-circle', title: 'WhatsApp order button', text: 'On every product, for those who like to chat.' },
  ] satisfies IconItem[],
};

export const manage = {
  heading: { text: 'Sheet mein badlo, website pe dekho.', urdu: true } satisfies Heading,
  intro: 'Your products live in a simple Google Sheet. Change the sheet, and your website changes too.',
  hint: 'Try it: change a price, or set the stock to 0.',
  sheetName: 'My store products',
  address: 'yourstore.pages.dev',
  addButton: 'Add a product',
  products: [
    { icon: 'shirt', name: 'Lawn kurta', price: 4500, stock: 12 },
    { icon: 'shopping-bag', name: 'Tote bag', price: 2800, stock: 8 },
    /** Appears with the "Add a product" button */
    { icon: 'watch', name: 'Watch', price: 3200, stock: 5 },
  ],
  points: [
    { title: 'Change a price', text: 'Edit one cell, from your phone or computer.' },
    { title: 'Add a product', text: 'Fill in a new row with its name, price and photos.' },
    { title: 'Mark it sold out', text: 'Set the stock to 0 and customers can no longer order it.' },
    ...(ordersInSheet ? [{ title: 'See your orders', text: 'Each one is a new row, with an email to you.' }] : []),
  ],
};

export const themesSection = {
  heading: { text: '6 designs, made for what you sell.' } satisfies Heading,
  note: "Not sure? We'll suggest one in your free demo.",
};

/** The /demo/<id>/ pages */
export const demoSection = {
  back: 'Back to designs',
  order: 'Get this store',
  missing: 'This demo is coming soon. Message us on WhatsApp and we will show you this design with your own products.',
};

export const processSection = {
  heading: { text: 'From DM to live store in 6 steps.' } satisfies Heading,
};

export const pricingSection = {
  heading: { text: 'One payment. Your store, forever.' } satisfies Heading,
  finderTitle: 'Which package fits me?',
  /** Shown on the suggested card. The rules are in PackageFinder.astro. */
  reasons: {
    manyProducts: 'With 50+ products, we upload up to 120 for you.',
    customSections: 'Custom sections like a lookbook or bundles are included here.',
    domain: 'Connecting your own domain is included here.',
    mediumCatalogue: 'For 15 to 50 products, we upload up to 50 for you.',
    small: 'All you need to start taking orders, at the lowest price.',
  },
  calculatorTitle: 'Work out your cost',
  runningCost: `Domain only, ${domainCost}, paid by you to the registrar. Hosting: free.`,
  smallPrint: `Your domain is paid by you (${domainCost} a year). Hosting is free.`,
};

export const deliverySection = {
  heading: { text: 'Kitne din lagte hain?', urdu: true } satisfies Heading,
  note: "The clock starts once you've confirmed your package, paid the advance and sent all content. Waiting for your feedback pauses it. Working days are Monday to Saturday.",
};

export const supportSection = {
  heading: { text: "We don't disappear after launch." } satisfies Heading,
  care: [
    'Fixes within 2 working days',
    'Up to 6 hours of small edits a year',
    '2 seasonal banner changes',
    ...(ordersInSheet ? ['We keep the order script working if Google changes something'] : []),
  ],
};

export const definitionsSection = {
  heading: { text: 'What our words mean.' } satisfies Heading,
  items: [
    {
      term: 'Delivery',
      text: `The day your store is live, a test order has gone through end to end, and the Cloudflare site${ordersInSheet ? ', Google Sheet and order script' : ' and Google Sheet'} have been moved to your own accounts. Free support starts that day.`,
    },
    {
      term: 'Delivery clock',
      text: 'Starts when your package is confirmed, the 50% advance is paid, and all content is received (logo, photos, prices, descriptions, policies). Waiting for your feedback pauses it.',
    },
    {
      term: 'Revision round',
      text: 'One list of changes sent together in a single message, within your package: text, colours, images, banner, section order, which products show where.',
      not: 'Not a revision: new features or pages, switching theme after the build starts, or changes after delivery. Unused rounds end at delivery.',
    },
    {
      term: 'Free support',
      text: "Fixing anything that doesn't work as delivered, WhatsApp help with the Sheet, photos and orders, and small text or image swaps (up to 1 hour a month).",
      not: 'Not included: new features, redesigns, new pages.',
    },
  ] as { term: string; text: string; not?: string }[],
};

export const ownership = {
  heading: { text: 'Aap ki website, aap ke naam.', urdu: true } satisfies Heading,
  items: [
    { icon: 'cloud', title: 'Your Cloudflare account' },
    { icon: 'file-spreadsheet', title: 'Your Google Sheet' },
    { icon: 'globe', title: 'Your domain' },
    { icon: 'users', title: 'Your customer data' },
  ] satisfies IconItem[],
  note: 'No lock-in. No monthly bill from us.',
};

export const faqSection = {
  heading: { text: 'Questions sellers ask us.' } satisfies Heading,
};

export const contactSection = {
  heading: { text: 'Free demo with your own products. No payment until you like it.' } satisfies Heading,
  button: 'Message us on WhatsApp',
  formTitle: 'Or tell us about your shop',
  formButton: 'Continue on WhatsApp',
};

export const footerText = 'Professional COD stores for Pakistani sellers. Pay once.';
