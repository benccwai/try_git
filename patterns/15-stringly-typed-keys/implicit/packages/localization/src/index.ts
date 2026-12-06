import en from '../locales/en.json';
import fr from '../locales/fr.json';

const CATALOGUES: Record<string, Record<string, string>> = { en, fr };

/**
 * Looks up a message. Falls back to English when the locale or the message is missing, and
 * to the key itself when English does not have it either.
 */
export function t(locale: string, key: string): string {
  return CATALOGUES[locale]?.[key] ?? CATALOGUES.en[key] ?? key;
}
