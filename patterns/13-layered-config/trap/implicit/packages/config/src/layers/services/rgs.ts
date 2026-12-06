// Trap: the RGS's own layer looks like the place for "the RGS wallet timeout", but the
// production layer is applied after it and still sets 1500. The edit changes development
// and staging instead.
import type { ConfigLayer } from '../layer';

const rgs: ConfigLayer = {
  wallet: { timeoutMs: 5000 },
  cache: { enabled: true, ttlSeconds: 5 },
};

export default rgs;
