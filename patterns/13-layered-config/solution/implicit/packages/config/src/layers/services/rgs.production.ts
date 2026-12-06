import type { ConfigLayer } from '../layer';

// Service + environment layers are applied last, so this wins over the production-wide
// wallet timeout without touching any other service.
const rgsProduction: ConfigLayer = {
  wallet: { timeoutMs: 5000 },
};

export default rgsProduction;
