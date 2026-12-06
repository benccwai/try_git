import type { ConfigLayer } from '../layer';

const backoffice: ConfigLayer = {
  session: { ttlMinutes: 15 },
  logging: { level: 'info' },
};

export default backoffice;
