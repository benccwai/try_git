import { describe, expect, it } from 'vitest';
import { createSession } from '../src/api';

describe('session (baseline)', () => {
  it('tracks a single session', () => {
    const session = createSession('alice');
    expect(session.spin(10)).toEqual({ totalWin: 10 });
    expect(session.spin(0)).toEqual({ totalWin: 10 });
    expect(session.spin(25)).toEqual({ totalWin: 35 });
    expect(session.summary()).toEqual({ playerId: 'alice', totalWin: 35, spins: 3, biggestWin: 25 });
  });
});
