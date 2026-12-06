import type { ConfigLayer } from '../layer';

const rgs: ConfigLayer = {
  wallet: { timeoutMs: 2500 },
  cache: { enabled: true, ttlSeconds: 5 },
};

export default rgs;
