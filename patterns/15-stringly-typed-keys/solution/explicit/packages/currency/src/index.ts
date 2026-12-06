import type { Country } from '@studio/jurisdictions';

export type Currency = 'GBP' | 'EUR' | 'SEK' | 'CAD';

export const CURRENCY_BY_COUNTRY: Record<Country, Currency> = {
  GB: 'GBP',
  MT: 'EUR',
  SE: 'SEK',
  CA: 'CAD',
};

interface Format {
  symbol: string;
  position: 'before' | 'after';
}

const FORMATS: Record<Currency, Format> = {
  GBP: { symbol: '£', position: 'before' },
  EUR: { symbol: '€', position: 'before' },
  SEK: { symbol: 'kr', position: 'after' },
  CAD: { symbol: '$', position: 'before' },
};

export function formatAmount(amount: number, currency: Currency): string {
  const value = amount.toFixed(2);
  const format = FORMATS[currency];
  return format.position === 'after' ? `${value} ${format.symbol}` : `${format.symbol}${value}`;
}
