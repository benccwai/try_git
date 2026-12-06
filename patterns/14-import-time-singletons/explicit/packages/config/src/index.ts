export interface StudioConfig {
  environment: string;
  wallet: { baseUrl: string; timeoutMs: number };
}

export type Env = Record<string, string | undefined>;

/** Reads the configuration from the given environment. No global state, no side effects. */
export function loadConfig(env: Env): StudioConfig {
  return {
    environment: env.STUDIO_ENV ?? 'development',
    wallet: {
      baseUrl: env.STUDIO_WALLET_URL ?? 'http://wallet.local',
      timeoutMs: Number(env.STUDIO_WALLET_TIMEOUT_MS ?? 2000),
    },
  };
}
