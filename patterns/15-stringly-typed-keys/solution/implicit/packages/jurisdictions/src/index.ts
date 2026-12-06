export interface Jurisdiction {
  /** Market code, as used in URLs and in configuration. */
  code: string;
  /** The regulator that licenses us there. */
  regulator: string;
  /** ISO 3166 country code. */
  country: string;
}

const JURISDICTIONS: Jurisdiction[] = [
  { code: 'uk', regulator: 'ukgc', country: 'GB' },
  { code: 'mt', regulator: 'mga', country: 'MT' },
  { code: 'se', regulator: 'sga', country: 'SE' },
  { code: 'on', regulator: 'agco', country: 'CA' },
];

export function listJurisdictions(): Jurisdiction[] {
  return [...JURISDICTIONS];
}

export function findJurisdiction(code: string): Jurisdiction | undefined {
  return JURISDICTIONS.find((jurisdiction) => jurisdiction.code === code);
}
