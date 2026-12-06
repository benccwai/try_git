import { RULES } from '@studio/compliance';
import { CURRENCY_BY_COUNTRY, formatAmount } from '@studio/currency';
import { manifest as emberfox } from '@studio/emberfox';
import { isJurisdiction, JURISDICTIONS, listJurisdictions } from '@studio/jurisdictions';
import { messagesFor } from '@studio/localization';
import { manifest as starfall } from '@studio/starfall';
import { manifest as tidepool } from '@studio/tidepool';

export interface MarketInfo {
  code: string;
  name: string;
  currency: string;
  /** The highest bet per spin, formatted in the currency of the market. */
  maxBet: string;
  autoplay: boolean;
  minSpinMs: number;
  helpline: string;
  licence: string;
  /** Ids of the games offered in the market. */
  games: string[];
}

const CATALOGUE = [starfall, emberfox, tidepool];

export function listMarkets(): string[] {
  return listJurisdictions();
}

export function getMarketInfo(code: string, locale: string): MarketInfo {
  if (!isJurisdiction(code)) throw new Error(`Unknown market: ${code}`);

  const { regulator, country } = JURISDICTIONS[code];
  const rules = RULES[regulator];
  const currency = CURRENCY_BY_COUNTRY[country];
  const messages = messagesFor(locale);

  return {
    code,
    name: messages.market[code].name,
    currency,
    maxBet: formatAmount(rules.maxBet, currency),
    autoplay: rules.autoplay,
    minSpinMs: rules.minSpinMs,
    helpline: messages.market[code].helpline,
    licence: messages.regulator[regulator].licence,
    games: CATALOGUE.filter((game) => game.certifiedIn[code]).map((game) => game.id),
  };
}
