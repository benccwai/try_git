import type { ServiceConfig } from '../types';

const defaults: ServiceConfig = {
  wallet: { timeoutMs: 2000, retries: 1 },
  session: { ttlMinutes: 30, realityCheckMinutes: 60 },
  logging: { level: 'debug' },
  cache: { enabled: false, ttlSeconds: 60 },
};

export default defaults;
