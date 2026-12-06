import type { Grid, RoundResult } from '../types';

function linePay(symbol: string, count: number): number {
  switch (symbol) {
    case 'A':
      return count === 5 ? 100 : count === 4 ? 20 : 5;
    case 'K':
      return count === 5 ? 75 : count === 4 ? 15 : 4;
    case 'Q':
      return count === 5 ? 50 : count === 4 ? 10 : 2;
    case 'J':
      return count === 5 ? 25 : count === 4 ? 5 : 1;
    default:
      return 0;
  }
}

export function evaluateLegacy(grid: Grid, bet: number): RoundResult {
  const payline = grid[1];
  let run = 1;
  while (run < payline.length && payline[run] === payline[0]) run++;
  const lineWin = run >= 3 ? bet * linePay(payline[0], run) : 0;

  let scatters = 0;
  for (const row of grid) {
    for (const symbol of row) {
      if (symbol === 'S') scatters++;
    }
  }

  let scatterWin = 0;
  if (scatters >= 5) scatterWin = bet * 50;
  else if (scatters === 4) scatterWin = bet * 10;
  else if (scatters === 3) scatterWin = bet * 3;

  return { lineWin, scatterWin, totalWin: lineWin + scatterWin };
}
