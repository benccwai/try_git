import { createDatabase, type Seed } from '@studio/db';
import type { RequestContext } from '@studio/platform';
import { retentionReport } from './retentionReport';
import { getPlayerRounds, getRound, getVoidedRounds, listRounds, voidRound } from './rounds';

export type { RoundSummary } from './rounds';

export function createBackoffice(seed: Seed) {
  const db = createDatabase(seed);

  return {
    /** The API as seen by one request. */
    as: (ctx: RequestContext) => ({
      listRounds: () => listRounds(db, ctx),
      getRound: (roundId: string) => getRound(db, ctx, roundId),
      getPlayerRounds: (playerId: string) => getPlayerRounds(db, ctx, playerId),
      voidRound: (roundId: string, at: string) => voidRound(db, ctx, roundId, at),
      getVoidedRounds: () => getVoidedRounds(db, ctx),
    }),
    retentionReport: () => retentionReport(db),
  };
}
