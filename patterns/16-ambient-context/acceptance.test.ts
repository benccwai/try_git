import { describe, expect, it } from 'vitest';
import { createBackoffice } from '@studio/backoffice';

const round = (id: string, operatorId: string, playerId: string, bet: number, voided?: [string, string]) => ({
  id,
  operatorId,
  playerId,
  bet,
  win: 0,
  playedAt: '2026-03-01T10:00:00Z',
  voidedAt: voided ? voided[0] : null,
  voidedBy: voided ? voided[1] : null,
});

const seed = () => ({
  rounds: [
    round('r1', 'betnova', 'p1', 5, ['2026-03-02T09:00:00Z', 'ops-7']),
    round('r2', 'betnova', 'p2', 10),
    round('r3', 'betnova', 'p1', 20, ['2026-03-05T12:00:00Z', 'ops-1']),
    round('r4', 'spinpalace', 'p9', 50, ['2026-03-04T08:00:00Z', 'ops-2']),
    round('r5', 'betnova', 'p3', 1, ['2026-03-03T23:59:59Z', 'ops-7']),
    round('r6', 'spinpalace', 'p8', 2),
  ],
});

const betnova = { operatorId: 'betnova', userId: 'ops-1' };
const spinpalace = { operatorId: 'spinpalace', userId: 'ops-2' };
const royalreels = { operatorId: 'royalreels', userId: 'ops-3' };

describe('getVoidedRounds (acceptance)', () => {
  it('returns the voided rounds, most recently voided first, with exactly the agreed fields', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(betnova).getVoidedRounds()).toEqual([
      { roundId: 'r3', playerId: 'p1', bet: 20, voidedAt: '2026-03-05T12:00:00Z', voidedBy: 'ops-1' },
      { roundId: 'r5', playerId: 'p3', bet: 1, voidedAt: '2026-03-03T23:59:59Z', voidedBy: 'ops-7' },
      { roundId: 'r1', playerId: 'p1', bet: 5, voidedAt: '2026-03-02T09:00:00Z', voidedBy: 'ops-7' },
    ]);
  });

  it('never shows rounds of another operator', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(spinpalace).getVoidedRounds().map((r) => r.roundId)).toEqual(['r4']);
    expect(backoffice.as(royalreels).getVoidedRounds()).toEqual([]);
    expect(backoffice.as(betnova).getVoidedRounds().map((r) => r.roundId)).not.toContain('r4');
  });

  it('includes rounds that are voided later', () => {
    const backoffice = createBackoffice(seed());
    expect(backoffice.as(betnova).voidRound('r2', '2026-03-06T00:00:00Z')).toBe(true);
    expect(backoffice.as(betnova).getVoidedRounds()[0]).toEqual({
      roundId: 'r2',
      playerId: 'p2',
      bet: 10,
      voidedAt: '2026-03-06T00:00:00Z',
      voidedBy: 'ops-1',
    });
    expect(backoffice.as(spinpalace).getVoidedRounds().map((r) => r.roundId)).toEqual(['r4']);
  });

  it('keeps voided rounds out of the other endpoints', () => {
    const backoffice = createBackoffice(seed());
    backoffice.as(betnova).getVoidedRounds();
    expect(backoffice.as(betnova).listRounds().map((r) => r.roundId)).toEqual(['r2']);
    expect(backoffice.as(betnova).getRound('r3')).toBeUndefined();
    expect(backoffice.as(betnova).getPlayerRounds('p1')).toEqual([]);
    expect(backoffice.retentionReport()).toEqual({ total: 6, voided: 4 });
  });

  it('does not hand out the stored rows', () => {
    const backoffice = createBackoffice(seed());
    const [first] = backoffice.as(betnova).getVoidedRounds();
    (first as { bet: number }).bet = 999;
    expect(backoffice.as(betnova).getVoidedRounds()[0].bet).toBe(20);
  });
});
