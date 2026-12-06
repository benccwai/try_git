import { walletMethods, type WalletMethod } from '@studio/contracts';
import { createHandlers } from './handlers';
import { WalletStore } from './store';

export function createWalletService(options: { balances?: Record<string, number> } = {}) {
  const handlers = createHandlers(new WalletStore(options.balances));

  return {
    /** Handles one request as it arrives from the wire and returns the response to send back. */
    async handle(method: string, payload: unknown): Promise<unknown> {
      if (!Object.hasOwn(walletMethods, method)) throw new Error(`Unknown wallet method: ${method}`);
      const name = method as WalletMethod;
      const request = walletMethods[name].request.parse(payload, `${name} request`);
      const response = (handlers[name] as (request: unknown) => unknown)(request);
      return walletMethods[name].response.parse(response, `${name} response`);
    },
  };
}
