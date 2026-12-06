import { describe, expect, it } from 'vitest';
import { createSession } from '../src/api';

describe('independent sessions (acceptance)', () => {
  it('keeps concurrent sessions apart', () => {
    const alice = createSession('alice');
    const bob = createSession('bob');
    alice.spin(10);
    bob.spin(100);
    alice.spin(5);
    expect(alice.summary()).toEqual({ playerId: 'alice', totalWin: 15, spins: 2, biggestWin: 10 });
    expect(bob.summary()).toEqual({ playerId: 'bob', totalWin: 100, spins: 1, biggestWin: 100 });
  });

  it('starts every new session from zero', () => {
    const first = createSession('carol');
    first.spin(40);
    const second = createSession('dave');
    expect(second.summary()).toEqual({ playerId: 'dave', totalWin: 0, spins: 0, biggestWin: 0 });
    expect(second.spin(1)).toEqual({ totalWin: 1 });
  });

  it('does not change a summary when it is read repeatedly', () => {
    const session = createSession('erin');
    session.spin(7);
    session.summary();
    session.summary();
    expect(session.summary()).toEqual({ playerId: 'erin', totalWin: 7, spins: 1, biggestWin: 7 });
  });
});
