import { array, number, object, optional, string, type Infer } from './schema';

/**
 * The wallet wire contract. This file is the single source of truth: the client and
 * the service both import these schemas, and the TypeScript types are inferred from them.
 */

export const BalanceRequest = object({
  playerId: string(),
});
export type BalanceRequest = Infer<typeof BalanceRequest>;

export const BalanceResponse = object({
  playerId: string(),
  balance: number(),
  currency: string(),
});
export type BalanceResponse = Infer<typeof BalanceResponse>;

export const DebitRequest = object({
  playerId: string(),
  roundId: string(),
  amount: number(),
  currency: string(),
  bonusId: optional(string()),
});
export type DebitRequest = Infer<typeof DebitRequest>;

export const CreditRequest = object({
  playerId: string(),
  roundId: string(),
  amount: number(),
  currency: string(),
  reason: optional(string()),
});
export type CreditRequest = Infer<typeof CreditRequest>;

export const TransactionsRequest = object({
  playerId: string(),
});
export type TransactionsRequest = Infer<typeof TransactionsRequest>;

export const Transaction = object({
  id: string(),
  playerId: string(),
  type: string(),
  amount: number(),
  currency: string(),
  roundId: string(),
  reason: optional(string()),
  bonusId: optional(string()),
});
export type Transaction = Infer<typeof Transaction>;

export const TransactionList = object({
  transactions: array(Transaction),
});
export type TransactionList = Infer<typeof TransactionList>;

export const walletMethods = {
  getBalance: { request: BalanceRequest, response: BalanceResponse },
  debit: { request: DebitRequest, response: Transaction },
  credit: { request: CreditRequest, response: Transaction },
  getTransactions: { request: TransactionsRequest, response: TransactionList },
} as const;

export type WalletMethod = keyof typeof walletMethods;
