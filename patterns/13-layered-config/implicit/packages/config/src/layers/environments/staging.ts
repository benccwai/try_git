import type { ConfigLayer } from '../layer';

const staging: ConfigLayer = {
  wallet: { retries: 2 },
  logging: { level: 'info' },
};

export default staging;
