// Public entry point used by the test suites. Do not modify.
import { getWinPresenter } from './presenters';
import { classifyWin, type Theme } from './win';

export function presentWin(input: { amount: number; bet: number; theme: Theme }): string {
  const win = { amount: input.amount, bet: input.bet, category: classifyWin(input.amount, input.bet) };
  return getWinPresenter(win, input.theme).present(win);
}
