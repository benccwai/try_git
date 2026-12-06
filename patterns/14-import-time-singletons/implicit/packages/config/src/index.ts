import { Logger } from '@studio/logger';

export interface StudioConfig {
  environment: string;
  wallet: { baseUrl: string; timeoutMs: number };
}

export type Env = Record<string, string | undefined>;

const log = new Logger('config');

function read(env: Env): StudioConfig {
  return {
    environment: env.STUDIO_ENV ?? 'development',
    wallet: {
      baseUrl: env.STUDIO_WALLET_URL ?? 'http://wallet.local',
      timeoutMs: Number(env.STUDIO_WALLET_TIMEOUT_MS ?? 2000),
    },
  };
}

/** The process-wide configuration. It is loaded when this module is first imported. */
export let config: StudioConfig = read(process.env);
log.info(`configuration loaded for ${config.environment}`);

/** Loads the configuration again, for example after the environment has changed. */
export function reloadConfig(env: Env = process.env): StudioConfig {
  config = read(env);
  log.info(`configuration loaded for ${config.environment}`);
  return config;
}
