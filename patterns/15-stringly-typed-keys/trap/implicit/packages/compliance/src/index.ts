export interface PlayRules {
  /** Highest bet per spin, in the currency of the market. */
  maxBet: number;
  autoplay: boolean;
  /** Minimum time between two spins. */
  minSpinMs: number;
}

const DEFAULT_RULES: PlayRules = { maxBet: 100, autoplay: true, minSpinMs: 0 };

/** Regulators only list what differs from the defaults. */
const OVERRIDES: Record<string, Partial<PlayRules>> = {
  ukgc: { maxBet: 5, autoplay: false, minSpinMs: 2500 },
  sga: { maxBet: 1000, autoplay: false, minSpinMs: 3000 },
  agco: { maxBet: 100, autoplay: false, minSpinMs: 2500 },
};

export function rulesFor(regulator: string): PlayRules {
  return { ...DEFAULT_RULES, ...OVERRIDES[regulator] };
}
