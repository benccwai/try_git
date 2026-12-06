import type { Jurisdiction, Regulator } from '@studio/jurisdictions';

/** The shape every locale has to fill in completely. */
export interface Messages {
  lobby: { title: string; play: string };
  market: Record<Jurisdiction, { name: string; helpline: string }>;
  regulator: Record<Regulator, { licence: string }>;
}
