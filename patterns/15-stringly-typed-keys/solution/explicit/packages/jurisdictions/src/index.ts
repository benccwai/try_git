/** Market code, as used in URLs and in configuration. */
export type Jurisdiction = 'uk' | 'mt' | 'se' | 'on';

/** The regulators that license us. */
export type Regulator = 'ukgc' | 'mga' | 'sga' | 'agco';

/** ISO 3166 country code. */
export type Country = 'GB' | 'MT' | 'SE' | 'CA';

export interface JurisdictionDefinition {
  regulator: Regulator;
  country: Country;
}

/**
 * Every table in the monorepo that holds something per market is a
 * `Record<Jurisdiction, ...>` (or per `Regulator`, `Country`, `Currency`), without
 * fallbacks. Adding a member to one of these unions makes the compiler point at every table
 * that needs a new entry.
 */
export const JURISDICTIONS: Record<Jurisdiction, JurisdictionDefinition> = {
  uk: { regulator: 'ukgc', country: 'GB' },
  mt: { regulator: 'mga', country: 'MT' },
  se: { regulator: 'sga', country: 'SE' },
  on: { regulator: 'agco', country: 'CA' },
};

export function listJurisdictions(): Jurisdiction[] {
  return Object.keys(JURISDICTIONS) as Jurisdiction[];
}

export function isJurisdiction(code: string): code is Jurisdiction {
  return Object.hasOwn(JURISDICTIONS, code);
}
