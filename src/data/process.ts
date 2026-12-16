export interface ProcessStep {
  title: string;
  text: string;
  /** Payment badge */
  badge?: string;
}

export const processSteps: ProcessStep[] = [
  { title: 'Free demo', text: 'We make it with 2 or 3 of your products.', badge: 'No payment' },
  { title: 'Pick a package', text: 'Pay 50%, send your photos and prices.', badge: 'Payment: 50%' },
  { title: 'We build it', text: 'Your store is ready to test in 3 to 8 working days.' },
  { title: 'You test', text: 'You test it on your phone and send changes.' },
  { title: 'You approve', text: 'Happy with it? Pay the remaining 50%.', badge: 'Payment: 50%' },
  { title: "You're live", text: 'We move it to your accounts and train you.' },
];

export const processGuarantee = {
  title: 'Your money is safe.',
  text: "You see a working store before paying in full, and nothing is handed over until the final payment. If we're late by more than 7 working days, you get your advance back.",
};
