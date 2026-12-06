const DEFAULT_CURRENCY = 'EUR';

/** Countries that do not use the default currency. */
const CURRENCY_BY_COUNTRY: Record<string, string> = {
  GB: 'GBP',
  SE: 'SEK',
  CA: 'CAD',
};

export function currencyFor(country: string): string {
  return CURRENCY_BY_COUNTRY[country] ?? DEFAULT_CURRENCY;
}

interface Format {
  symbol: string;
  /** The symbol goes after the amount. */
  after?: boolean;
}

const FORMATS: Record<string, Format> = {
  GBP: { symbol: '£' },
  EUR: { symbol: '€' },
  SEK: { symbol: 'kr', after: true },
  CAD: { symbol: '$' },
};

export function formatAmount(amount: number, currency: string): string {
  const value = amount.toFixed(2);
  const format = FORMATS[currency];
  if (!format) return `${value} ${currency}`;
  return format.after ? `${value} ${format.symbol}` : `${format.symbol}${value}`;
}
