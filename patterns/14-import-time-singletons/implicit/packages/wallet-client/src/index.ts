import { config } from '@studio/config';
import { getLogger } from '@studio/logger';

const log = getLogger('wallet');

export function describeWalletConnection(): string {
  log.debug(`wallet timeout is ${config.wallet.timeoutMs} ms`);
  return `${config.wallet.baseUrl} (${config.wallet.timeoutMs} ms)`;
}
