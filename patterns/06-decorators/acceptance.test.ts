import { describe, expect, it } from 'vitest';
import { createGame } from '../src/api';

describe('loyalty feature (acceptance)', () => {
  it('starts at zero points', () => {
    expect(createGame().getFeatureState('loyalty')).toEqual({ points: 0 });
  });

  it('awards one point per win and five extra for big wins', () => {
    const game = createGame();
    game.emit('PLAYER_WON', { amount: 10 });
    game.emit('PLAYER_LOST', {});
    game.emit('PLAYER_WON', { amount: 499 });
    game.emit('PLAYER_WON', { amount: 500 });
    expect(game.getFeatureState('loyalty')).toEqual({ points: 8 });
  });

  it('keeps points per game instance', () => {
    const a = createGame();
    const b = createGame();
    a.emit('PLAYER_WON', { amount: 10 });
    expect(b.getFeatureState('loyalty')).toEqual({ points: 0 });
  });

  it('leaves the existing features working', () => {
    const game = createGame();
    game.emit('PLAYER_WON', { amount: 600 });
    expect(game.getFeatureState('bonus')).toEqual({ triggered: 1 });
    expect(game.getFeatureState('streak')).toEqual({ current: 1, best: 1 });
  });
});
