import { newIdempotencyKey, withRetry, type Wallet } from '@studio/wallet';

const BONUS_BUY_MULTIPLIER = 100;

export async function placeBet(wallet: Wallet, playerId: string, bet: number): Promise<{ balance: number }> {
  const balance = await withRetry(() => wallet.debit(playerId, bet));
  return { balance };
}

export async function settleWin(wallet: Wallet, playerId: string, win: number): Promise<{ balance: number }> {
  const balance = await withRetry(() => wallet.credit(playerId, win));
  return { balance };
}

export async function buyBonus(
  wallet: Wallet,
  playerId: string,
  bet: number,
): Promise<{ cost: number; balance: number }> {
  const cost = bet * BONUS_BUY_MULTIPLIER;
  // One key per purchase, created before the first attempt: a retry after a lost answer
  // repeats the same transaction and the wallet charges it only once.
  const idempotencyKey = newIdempotencyKey();
  const { balance } = await withRetry(() =>
    wallet.transactions.debit({ playerId, amount: cost, idempotencyKey }),
  );
  return { cost, balance };
}
