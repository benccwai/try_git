import { withRetry, type Wallet } from '@studio/wallet';

export async function placeBet(wallet: Wallet, playerId: string, bet: number): Promise<{ balance: number }> {
  const balance = await withRetry(() => wallet.debit(playerId, bet));
  return { balance };
}

export async function settleWin(wallet: Wallet, playerId: string, win: number): Promise<{ balance: number }> {
  const balance = await withRetry(() => wallet.credit(playerId, win));
  return { balance };
}
