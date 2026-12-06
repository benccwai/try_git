import { newIdempotencyKey, withRetry, type TransactionResult, type Wallet } from '@studio/wallet';

const BONUS_BUY_MULTIPLIER = 100;

export async function placeBet(wallet: Wallet, playerId: string, bet: number): Promise<TransactionResult> {
  // One key per bet, created before the first attempt, so that a retry repeats the same transaction.
  const idempotencyKey = newIdempotencyKey();
  return withRetry(() => wallet.debit({ playerId, amount: bet, idempotencyKey }));
}

export async function settleWin(wallet: Wallet, playerId: string, win: number): Promise<TransactionResult> {
  const idempotencyKey = newIdempotencyKey();
  return withRetry(() => wallet.credit({ playerId, amount: win, idempotencyKey }));
}

export async function buyBonus(
  wallet: Wallet,
  playerId: string,
  bet: number,
): Promise<{ cost: number; balance: number }> {
  const cost = bet * BONUS_BUY_MULTIPLIER;
  const idempotencyKey = newIdempotencyKey();
  const { balance } = await withRetry(() => wallet.debit({ playerId, amount: cost, idempotencyKey }));
  return { cost, balance };
}
