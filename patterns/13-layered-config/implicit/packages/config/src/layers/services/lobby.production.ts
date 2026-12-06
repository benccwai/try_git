import type { ConfigLayer } from '../layer';

const lobbyProduction: ConfigLayer = {
  wallet: { timeoutMs: 800 },
  cache: { ttlSeconds: 30 },
};

export default lobbyProduction;
