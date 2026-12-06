// Public entry point used by the test suites. Do not modify.
import { setupPresenters } from './setup';
import { classifyWin, type Theme } from './win';

export function presentWin(input: { amount: number; bet: number; theme: Theme }): string {
  const registry = setupPresenters(input.theme);
  const win = { amount: input.amount, bet: input.bet, category: classifyWin(input.amount, input.bet) };
  return registry.get(win.category).present(win);
}
