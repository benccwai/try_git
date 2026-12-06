import type { Database } from '@studio/db';

/** Nightly figures for the data retention report. Covers all operators, so it takes no context. */
export function retentionReport(db: Database): { total: number; voided: number } {
  return {
    total: db.rounds.length,
    voided: db.rounds.filter((round) => round.voidedAt !== null).length,
  };
}
