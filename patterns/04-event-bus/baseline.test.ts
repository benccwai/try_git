import { describe, expect, it } from 'vitest';
import { createGame } from '../src/api';

describe('wins (baseline)', () => {
  it('credits base-game wins', () => {
    const game = createGame({ mode: 'base', balance: 1000 });
    game.win(100);
    expect(game.snapshot()).toEqual({ balance: 1100, sounds: ['win'], totalWon: 100 });
  });

  it('plays the big-win sound for large base-game wins', () => {
    const game = createGame({ mode: 'base', balance: 0 });
    game.win(1000);
    expect(game.snapshot().sounds).toEqual(['big-win']);
  });

  it('reports multiplied free-spin wins to audio and achievements', () => {
    const game = createGame({ mode: 'freeSpins', balance: 0 });
    game.win(400);
    expect(game.snapshot().sounds).toEqual(['big-win']);
    expect(game.snapshot().totalWon).toBe(1200);
  });
});
