const number = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });

/** 30000 -> "PKR 30,000" (the space does not break across lines) */
export const formatPKR = (amount: number) => `PKR ${number.format(amount)}`;
