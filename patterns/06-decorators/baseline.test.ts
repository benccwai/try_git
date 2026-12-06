import { describe, expect, it } from 'vitest';
import { createGame } from '../src/api';

describe('features (baseline)', () => {
  it('triggers the bonus on a win of 100 or more', () => {
    const game = createGame();
    game.emit('PLAYER_WON', { amount: 50 });
    expect(game.getFeatureState('bonus')).toEqual({ triggered: 0 });
    game.emit('PLAYER_WON', { amount: 150 });
    expect(game.getFeatureState('bonus')).toEqual({ triggered: 1 });
  });

  it('tracks win streaks', () => {
    const game = createGame();
    game.emit('PLAYER_WON', { amount: 10 });
    game.emit('PLAYER_WON', { amount: 10 });
    expect(game.getFeatureState('streak')).toEqual({ current: 2, best: 2 });
    game.emit('PLAYER_LOST', {});
    game.emit('PLAYER_WON', { amount: 10 });
    expect(game.getFeatureState('streak')).toEqual({ current: 1, best: 2 });
  });

  it('returns undefined for unknown features', () => {
    expect(createGame().getFeatureState('nope')).toBeUndefined();
  });
});
