import type { ConfigLayer } from '../layer';

const lobby: ConfigLayer = {
  session: { ttlMinutes: 120 },
  cache: { enabled: true },
};

export default lobby;
