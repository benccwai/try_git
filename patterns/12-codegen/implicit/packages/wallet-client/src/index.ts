import {
  walletMethods,
  type BalanceResponse,
  type CreditRequest,
  type DebitRequest,
  type Transaction,
  type WalletMethod,
} from './generated/wallet.gen';

export type { BalanceResponse, CreditRequest, DebitRequest, Transaction };

export interface Transport {
  /** Sends one request over the wire and resolves with the raw response. */
  send(method: string, payload: unknown): Promise<unknown>;
}

type ResponseOf<M extends WalletMethod> = ReturnType<(typeof walletMethods)[M]['response']>;

export function createWalletClient(transport: Transport) {
  async function call<M extends WalletMethod>(method: M, request: unknown): Promise<ResponseOf<M>> {
    const payload = walletMethods[method].request(request);
    const raw = await transport.send(method, payload);
    return walletMethods[method].response(raw) as ResponseOf<M>;
  }

  return {
    getBalance: (playerId: string) => call('getBalance', { playerId }),
    debit: (request: DebitRequest) => call('debit', request),
    credit: (request: CreditRequest) => call('credit', request),
    getTransactions: async (playerId: string) => (await call('getTransactions', { playerId })).transactions,
  };
}

export type WalletClient = ReturnType<typeof createWalletClient>;
