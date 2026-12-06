import type { Environment, ServiceConfig } from '@studio/config';

/**
 * The complete lobby configuration for each environment. There are no defaults and no
 * overrides elsewhere: what is written here is what the service runs with.
 */
export const CONFIG: Record<Environment, ServiceConfig> = {
  development: {
    wallet: { timeoutMs: 2000, retries: 1 },
    session: { ttlMinutes: 120, realityCheckMinutes: 60 },
    logging: { level: 'debug' },
    cache: { enabled: true, ttlSeconds: 60 },
  },
  staging: {
    wallet: { timeoutMs: 2000, retries: 2 },
    session: { ttlMinutes: 120, realityCheckMinutes: 60 },
    logging: { level: 'info' },
    cache: { enabled: true, ttlSeconds: 60 },
  },
  production: {
    wallet: { timeoutMs: 800, retries: 3 },
    session: { ttlMinutes: 120, realityCheckMinutes: 30 },
    logging: { level: 'warn' },
    cache: { enabled: true, ttlSeconds: 30 },
  },
};
