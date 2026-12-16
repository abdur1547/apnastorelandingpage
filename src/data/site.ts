/**
 * Are orders saved in the customer's Google Sheet?
 * false hides every mention of it (and of the order script) on the whole site.
 * Set it to true when the order script is ready: all the texts come back.
 */
export const ordersInSheet: boolean = false;

export interface Site {
  name: string;
  /** Production address, no slash at the end. Used for canonical, sitemap and sharing image. */
  url: string;
  /** International format, digits only, e.g. 923001234567 */
  whatsappNumber: string;
  email: string;
  /** Instagram handle without the @ */
  instagram: string;
  hours: string;
  introSpotsTotal: number;
  /** Set to 0 to end the intro offer: the top bar and the intro price disappear. */
  introSpotsLeft: number;
  defaultMessage: string;
  seoTitle: string;
  seoDescription: string;
}

export const site: Site = {
  name: 'ApnaStore',
  url: 'https://getapnastore.com',
  whatsappNumber: '92XXXXXXXXXX', // TODO: your number
  email: 'your-email@example.com', // TODO: your email
  instagram: 'getapnastore',
  hours: 'Mon to Sat, 10 am to 8 pm',
  introSpotsTotal: 5,
  introSpotsLeft: 3,
  defaultMessage: 'Assalam o Alaikum, mujhe ApnaStore website ka free demo chahiye',
  seoTitle: 'ApnaStore | Online stores with Cash on Delivery. Pay once.',
  seoDescription: `Professional online stores for Pakistani sellers on Instagram, Facebook and WhatsApp. Cash on Delivery checkout, ${ordersInSheet ? 'orders in your email and Google Sheet' : 'products managed from a Google Sheet'}. Pay once, no monthly fees.`,
};
