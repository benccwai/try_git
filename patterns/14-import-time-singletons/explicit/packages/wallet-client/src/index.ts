import type { StudioConfig } from '@studio/config';
import type { Logger } from '@studio/logger';

export function createWalletClient(deps: { config: StudioConfig; logger: Logger }) {
  return {
    describeConnection(): string {
      deps.logger.debug(`wallet timeout is ${deps.config.wallet.timeoutMs} ms`);
      return `${deps.config.wallet.baseUrl} (${deps.config.wallet.timeoutMs} ms)`;
    },
  };
}
