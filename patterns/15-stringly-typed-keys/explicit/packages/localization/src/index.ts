import { en } from './locales/en';
import { fr } from './locales/fr';
import type { Messages } from './messages';

export type { Messages } from './messages';

export type Locale = 'en' | 'fr';

const MESSAGES: Record<Locale, Messages> = { en, fr };

function isLocale(locale: string): locale is Locale {
  return Object.hasOwn(MESSAGES, locale);
}

/** The messages of a locale. A locale we do not have gets English. */
export function messagesFor(locale: string): Messages {
  return isLocale(locale) ? MESSAGES[locale] : MESSAGES.en;
}
