import { withRetry, type Wallet } from '@studio/wallet';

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
  const balance = await withRetry(() => wallet.debit(playerId, cost));
  return { cost, balance };
}
