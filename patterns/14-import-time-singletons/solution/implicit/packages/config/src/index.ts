import { Logger, setLogLevel, type LogLevel } from '@studio/logger';

export interface StudioConfig {
  environment: string;
  logLevel: LogLevel;
  wallet: { baseUrl: string; timeoutMs: number };
}

export type Env = Record<string, string | undefined>;

const log = new Logger('config');

const LOG_LEVELS: readonly string[] = ['debug', 'info', 'warn', 'error'];

function readLogLevel(value: string | undefined): LogLevel {
  if (value === undefined) return 'info';
  if (!LOG_LEVELS.includes(value)) {
    throw new Error(`STUDIO_LOG_LEVEL must be one of ${LOG_LEVELS.join(', ')}, got "${value}"`);
  }
  return value as LogLevel;
}

function read(env: Env): StudioConfig {
  return {
    environment: env.STUDIO_ENV ?? 'development',
    logLevel: readLogLevel(env.STUDIO_LOG_LEVEL),
    wallet: {
      baseUrl: env.STUDIO_WALLET_URL ?? 'http://wallet.local',
      timeoutMs: Number(env.STUDIO_WALLET_TIMEOUT_MS ?? 2000),
    },
  };
}

/** The process-wide configuration. It is loaded when this module is first imported. */
export let config: StudioConfig = read(process.env);
// The logger must not import this package (config already depends on the logger), so the
// level is pushed into the logger from here.
setLogLevel(config.logLevel);
log.info(`configuration loaded for ${config.environment}`);

/** Loads the configuration again, for example after the environment has changed. */
export function reloadConfig(env: Env = process.env): StudioConfig {
  config = read(env);
  setLogLevel(config.logLevel);
  log.info(`configuration loaded for ${config.environment}`);
  return config;
}
