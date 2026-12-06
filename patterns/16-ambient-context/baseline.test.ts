import { describe, expect, it } from 'vitest';
import { createBackoffice } from '@studio/backoffice';

const round = (id: string, operatorId: string, playerId: string, playedAt: string, voided?: [string, string]) => ({
  id,
  operatorId,
  playerId,
  bet: 2,
  win: 0,
  playedAt,
  voidedAt: voided ? voided[0] : null,
  voidedBy: voided ? voided[1] : null,
});

const seed = () => ({
  rounds: [
    round('r1', 'betnova', 'p1', '2026-03-01T10:00:00Z'),
    round('r2', 'betnova', 'p2', '2026-03-01T11:00:00Z'),
    round('r3', 'betnova', 'p1', '2026-03-01T12:00:00Z', ['2026-03-02T09:00:00Z', 'ops-7']),
    round('r4', 'spinpalace', 'p1', '2026-03-01T13:00:00Z'),
    round('r5', 'betnova', 'p1', '2026-03-01T14:00:00Z'),
  ],
});

const betnova = { operatorId: 'betnova', userId: 'ops-1' };
const spinpalace = { operatorId: 'spinpalace', userId: 'ops-2' };

describe('back office rounds (baseline)', () => {
  it('lists the rounds of the requesting operator, newest first, without voided rounds', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(betnova).listRounds()).toEqual([
      { roundId: 'r5', playerId: 'p1', bet: 2, win: 0, playedAt: '2026-03-01T14:00:00Z' },
      { roundId: 'r2', playerId: 'p2', bet: 2, win: 0, playedAt: '2026-03-01T11:00:00Z' },
      { roundId: 'r1', playerId: 'p1', bet: 2, win: 0, playedAt: '2026-03-01T10:00:00Z' },
    ]);
    expect(backoffice.as(spinpalace).listRounds().map((r) => r.roundId)).toEqual(['r4']);
  });

  it('finds a round only for its own operator and only while it is not voided', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(betnova).getRound('r1')?.roundId).toBe('r1');
    expect(backoffice.as(spinpalace).getRound('r1')).toBeUndefined();
    expect(backoffice.as(betnova).getRound('r3')).toBeUndefined();
  });

  it('lists the rounds of a player within the operator', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(betnova).getPlayerRounds('p1').map((r) => r.roundId)).toEqual(['r5', 'r1']);
    expect(backoffice.as(spinpalace).getPlayerRounds('p1').map((r) => r.roundId)).toEqual(['r4']);
  });

  it('voids a round of the requesting operator', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(betnova).voidRound('r2', '2026-03-03T08:00:00Z')).toBe(true);
    expect(backoffice.as(betnova).listRounds().map((r) => r.roundId)).toEqual(['r5', 'r1']);
    expect(backoffice.as(betnova).voidRound('r2', '2026-03-03T08:05:00Z')).toBe(false);
    expect(backoffice.as(betnova).voidRound('r4', '2026-03-03T08:00:00Z')).toBe(false);
    expect(backoffice.as(spinpalace).listRounds().map((r) => r.roundId)).toEqual(['r4']);
  });

  it('reports retention figures across all operators', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.retentionReport()).toEqual({ total: 5, voided: 1 });
  });
});
