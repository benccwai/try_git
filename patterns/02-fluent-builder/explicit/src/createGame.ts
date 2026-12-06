export interface FeatureFlags {
  readonly bonus: boolean;
  readonly freeSpins: boolean;
  readonly jackpot: boolean;
}

/** The complete, immutable description of a game. Every field is required. */
export interface GameConfig {
  readonly theme: string;
  readonly reels: { readonly columns: number; readonly rows: number };
  readonly features: FeatureFlags;
}

export interface GameSnapshot {
  theme: string;
  reels: { columns: number; rows: number };
  features: string[];
}

export const NO_FEATURES: FeatureFlags = { bonus: false, freeSpins: false, jackpot: false };

export interface Game {
  readonly config: GameConfig;
  hasFeature(name: keyof FeatureFlags): boolean;
  snapshot(): GameSnapshot;
}

export function createGame(config: GameConfig): Game {
  return {
    config,
    hasFeature: (name) => config.features[name],
    snapshot: () => ({
      theme: config.theme,
      reels: { ...config.reels },
      features: (Object.keys(config.features) as (keyof FeatureFlags)[]).filter((f) => config.features[f]).sort(),
    }),
  };
}
