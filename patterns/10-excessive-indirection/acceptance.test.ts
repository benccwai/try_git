import { describe, expect, it } from 'vitest';
import { createGame } from '../src/api';

describe('bonus win cap (acceptance)', () => {
  it('caps regular bonus wins in manual play', () => {
    const game = createGame({ bet: 2, autoplay: false, balance: 0 });
    game.bonusWin(5000);
    expect(game.state()).toEqual({ balance: 1000, bonusWinnings: 1000 });
  });

  it('caps pick-game wins in manual play', () => {
    const game = createGame({ bet: 1, autoplay: false, balance: 0 });
    game.pickWin(800);
    expect(game.state()).toEqual({ balance: 500, bonusWinnings: 500 });
  });

  it('caps both kinds of win in autoplay', () => {
    const game = createGame({ bet: 1, autoplay: true, balance: 0 });
    game.bonusWin(900);
    game.pickWin(700);
    game.endRound();
    expect(game.state()).toEqual({ balance: 1000, bonusWinnings: 1000 });
  });

  it('caps each win separately, not the round total', () => {
    const game = createGame({ bet: 1, autoplay: true, balance: 0 });
    game.bonusWin(400);
    game.bonusWin(400);
    game.endRound();
    expect(game.state()).toEqual({ balance: 800, bonusWinnings: 800 });
  });

  it('leaves wins at or below the cap unchanged', () => {
    const game = createGame({ bet: 3, autoplay: false, balance: 0 });
    game.bonusWin(1500);
    game.pickWin(10);
    expect(game.state()).toEqual({ balance: 1510, bonusWinnings: 1510 });
  });
});
