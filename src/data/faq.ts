import { formatPKR } from '../lib/format';
import { addonPrice, domainCost } from './addons';
import { ordersInSheet } from './site';

export interface FaqItem {
  question: string;
  /** Plain text: also used for the FAQ data that Google reads */
  answer: string;
  link?: { label: string; href: string };
}

const definitionsLink = { label: 'Read the full definitions', href: '#definitions' };

export const faq: FaqItem[] = [
  {
    question: 'Is there any monthly fee?',
    answer:
      'No. Hosting on Cloudflare and Google Sheets is free. Only your domain renews yearly, if you choose to have one.',
  },
  {
    question: 'What does a domain cost and who pays?',
    answer: `A .com or .pk costs ${domainCost} a year. It is bought in your name and you pay the registrar directly. Connecting it is included in Business and Premium, and costs ${formatPKR(addonPrice('domain'))} on Starter.`,
  },
  {
    question: 'How do orders reach me?',
    answer: `You get an email for every order, and your customer gets one too.${ordersInSheet ? ' Each order is also saved as a new row in your Google Sheet.' : ''}`,
  },
  {
    question: 'Can I change prices and add products myself?',
    answer: 'Yes, from the Google Sheet on your phone. We show you how.',
  },
  {
    question: 'Can customers pay online?',
    answer: 'Not yet. Your store takes Cash on Delivery and WhatsApp orders.',
  },
  {
    question: 'What counts as a revision?',
    answer:
      'One list of changes sent together in a single message: text, colours, images, banner, section order, or which products show where. New features, new pages and switching theme are not revisions.',
    link: definitionsLink,
  },
  {
    question: 'When is my store "delivered"?',
    answer:
      'The day your store is live, a test order has gone through, and everything has been moved to your own accounts. Your free support starts that day.',
    link: definitionsLink,
  },
  {
    question: 'What if I need more products uploaded later?',
    answer: `We upload them for ${formatPKR(addonPrice('products'))} per 10 products, or you add them yourself for free.`,
  },
  {
    question: 'Do I need to be technical?',
    answer: 'No. If you can use WhatsApp and Excel, you can run your store.',
  },
  {
    question: 'What happens after free support ends?',
    answer: `Your store keeps running. You can take the optional Care Plan at ${formatPKR(addonPrice('care'))} a year, or just ask for help when you need it.`,
  },
];
