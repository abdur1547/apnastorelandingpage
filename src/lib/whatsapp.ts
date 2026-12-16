import { site } from '../data/site';

export const waLink = (message: string = site.defaultMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
