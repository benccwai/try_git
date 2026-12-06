import { describe, expect, it } from 'vitest';
import { createGame } from '../src/api';

describe('bonus wins (baseline)', () => {
  it('pays bonus and pick wins immediately in manual play', () => {
    const game = createGame({ bet: 2, autoplay: false, balance: 1000 });
    game.bonusWin(100);
    game.pickWin(50);
    expect(game.state()).toEqual({ balance: 1150, bonusWinnings: 150 });
  });

  it('pays wins at the end of the round in autoplay', () => {
    const game = createGame({ bet: 2, autoplay: true, balance: 1000 });
    game.bonusWin(100);
    game.pickWin(50);
    expect(game.state()).toEqual({ balance: 1000, bonusWinnings: 0 });
    game.endRound();
    expect(game.state()).toEqual({ balance: 1150, bonusWinnings: 150 });
  });
});
