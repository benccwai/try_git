import {
  walletMethods,
  type BalanceResponse,
  type CreditRequest,
  type DebitRequest,
  type Infer,
  type Transaction,
  type WalletMethod,
} from '@studio/contracts';

export type { BalanceResponse, CreditRequest, DebitRequest, Transaction };

export interface Transport {
  /** Sends one request over the wire and resolves with the raw response. */
  send(method: string, payload: unknown): Promise<unknown>;
}

type ResponseOf<M extends WalletMethod> = Infer<(typeof walletMethods)[M]['response']>;

export function createWalletClient(transport: Transport) {
  async function call<M extends WalletMethod>(method: M, request: unknown): Promise<ResponseOf<M>> {
    const payload = walletMethods[method].request.parse(request, `${method} request`);
    const raw = await transport.send(method, payload);
    return walletMethods[method].response.parse(raw, `${method} response`) as ResponseOf<M>;
  }

  return {
    getBalance: (playerId: string) => call('getBalance', { playerId }),
    debit: (request: DebitRequest) => call('debit', request),
    credit: (request: CreditRequest) => call('credit', request),
    getTransactions: async (playerId: string) => (await call('getTransactions', { playerId })).transactions,
  };
}

export type WalletClient = ReturnType<typeof createWalletClient>;
