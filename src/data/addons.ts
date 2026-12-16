export type AddonId = 'domain' | 'products' | 'revision' | 'section' | 'care' | 'hourly';

export interface Addon {
  id: AddonId;
  name: string;
  /** PKR */
  price: number;
  /** Shown after the price, e.g. "per 10 products" */
  unit: string;
  /** once: part of the one-time total. yearly: shown separately. */
  billing: 'once' | 'yearly' | 'hourly';
  /** Highest quantity of the stepper. Leave out for a simple on/off add-on. */
  maxQuantity?: number;
  /** true: free and switched off for packages with `domainIncluded` */
  freeWithDomainPackages?: boolean;
  /** false: kept here for reference, never shown on the page */
  visible: boolean;
}

export const addons: Addon[] = [
  {
    id: 'domain',
    name: 'Custom domain connection',
    price: 3_000,
    unit: 'one-time',
    billing: 'once',
    freeWithDomainPackages: true,
    visible: true,
  },
  {
    id: 'products',
    name: 'Extra products uploaded',
    price: 1_500,
    unit: 'per 10 products',
    billing: 'once',
    maxQuantity: 50,
    visible: true,
  },
  {
    id: 'revision',
    name: 'Extra revision round',
    price: 3_000,
    unit: 'each',
    billing: 'once',
    maxQuantity: 10,
    visible: true,
  },
  {
    id: 'section',
    name: 'Extra custom section or page',
    price: 5_000,
    unit: 'each',
    billing: 'once',
    maxQuantity: 10,
    visible: true,
  },
  {
    id: 'care',
    name: 'Care Plan',
    price: 12_000,
    unit: 'a year',
    billing: 'yearly',
    visible: true,
  },
  {
    id: 'hourly',
    name: 'Hourly support (30-minute blocks)',
    price: 1_500,
    unit: 'an hour',
    billing: 'hourly',
    visible: false,
  },
];

export const visibleAddons = addons.filter((addon) => addon.visible);

export function addonPrice(id: AddonId): number {
  const addon = addons.find((item) => item.id === id);
  if (!addon) throw new Error(`Add-on "${id}" is missing in src/data/addons.ts`);
  return addon.price;
}

/** What a .com or .pk costs, paid by the customer to the registrar */
export const domainCost = 'about PKR 3,000 to 5,000';
