export type Theme = 'standard' | 'neon';
export type WinCategory = 'normal' | 'big' | 'mega';

export interface Win {
  amount: number;
  bet: number;
  category: WinCategory;
}

export function classifyWin(amount: number, bet: number): WinCategory {
  const ratio = amount / bet;
  if (ratio >= 50) return 'mega';
  if (ratio >= 15) return 'big';
  return 'normal';
}
