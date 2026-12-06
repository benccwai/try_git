import type { Regulator } from '@studio/jurisdictions';

export interface PlayRules {
  /** Highest bet per spin, in the currency of the market. */
  maxBet: number;
  autoplay: boolean;
  /** Minimum time between two spins. */
  minSpinMs: number;
}

export const RULES: Record<Regulator, PlayRules> = {
  ukgc: { maxBet: 5, autoplay: false, minSpinMs: 2500 },
  mga: { maxBet: 100, autoplay: true, minSpinMs: 0 },
  sga: { maxBet: 1000, autoplay: false, minSpinMs: 3000 },
  agco: { maxBet: 100, autoplay: false, minSpinMs: 2500 },
};
