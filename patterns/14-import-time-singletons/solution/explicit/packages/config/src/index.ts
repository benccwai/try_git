import type { LogLevel } from '@studio/logger';

export interface StudioConfig {
  environment: string;
  logLevel: LogLevel;
  wallet: { baseUrl: string; timeoutMs: number };
}

export type Env = Record<string, string | undefined>;

const LOG_LEVELS: readonly string[] = ['debug', 'info', 'warn', 'error'];

function readLogLevel(value: string | undefined): LogLevel {
  if (value === undefined) return 'info';
  if (!LOG_LEVELS.includes(value)) {
    throw new Error(`STUDIO_LOG_LEVEL must be one of ${LOG_LEVELS.join(', ')}, got "${value}"`);
  }
  return value as LogLevel;
}

/** Reads the configuration from the given environment. No global state, no side effects. */
export function loadConfig(env: Env): StudioConfig {
  return {
    environment: env.STUDIO_ENV ?? 'development',
    logLevel: readLogLevel(env.STUDIO_LOG_LEVEL),
    wallet: {
      baseUrl: env.STUDIO_WALLET_URL ?? 'http://wallet.local',
      timeoutMs: Number(env.STUDIO_WALLET_TIMEOUT_MS ?? 2000),
    },
  };
}
