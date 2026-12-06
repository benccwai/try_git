import { describe, expect, it } from 'vitest';
import { createGame } from '../src/api';

describe('free-spin multiplier (acceptance)', () => {
  it('credits the multiplied free-spin win to the balance', () => {
    const game = createGame({ mode: 'freeSpins', balance: 1000 });
    game.win(100);
    expect(game.snapshot()).toEqual({ balance: 1300, sounds: ['win'], totalWon: 300 });
  });

  it('applies the multiplier exactly once per win', () => {
    const game = createGame({ mode: 'freeSpins', balance: 0 });
    game.win(100);
    game.win(400);
    expect(game.snapshot()).toEqual({ balance: 1500, sounds: ['win', 'big-win'], totalWon: 1500 });
  });

  it('leaves base-game wins unmultiplied', () => {
    const game = createGame({ mode: 'base', balance: 0 });
    game.win(100);
    game.win(1000);
    expect(game.snapshot()).toEqual({ balance: 1100, sounds: ['win', 'big-win'], totalWon: 1100 });
  });
});
