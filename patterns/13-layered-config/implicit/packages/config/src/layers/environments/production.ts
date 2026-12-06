import type { ConfigLayer } from '../layer';

const production: ConfigLayer = {
  wallet: { timeoutMs: 1500, retries: 3 },
  session: { realityCheckMinutes: 30 },
  logging: { level: 'warn' },
  cache: { ttlSeconds: 300 },
};

export default production;
