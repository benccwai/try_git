import { rulesFor } from '@studio/compliance';
import { currencyFor, formatAmount } from '@studio/currency';
import { manifest as emberfox } from '@studio/emberfox';
import { findJurisdiction, listJurisdictions } from '@studio/jurisdictions';
import { t } from '@studio/localization';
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
  return listJurisdictions().map((jurisdiction) => jurisdiction.code);
}

export function getMarketInfo(code: string, locale: string): MarketInfo {
  const jurisdiction = findJurisdiction(code);
  if (!jurisdiction) throw new Error(`Unknown market: ${code}`);

  const rules = rulesFor(jurisdiction.regulator);
  const currency = currencyFor(jurisdiction.country);

  return {
    code,
    name: t(locale, `market.${code}.name`),
    currency,
    maxBet: formatAmount(rules.maxBet, currency),
    autoplay: rules.autoplay,
    minSpinMs: rules.minSpinMs,
    helpline: t(locale, `market.${code}.helpline`),
    licence: t(locale, `regulator.${jurisdiction.regulator}.licence`),
    games: CATALOGUE.filter((game) => game.markets.includes(code)).map((game) => game.id),
  };
}
