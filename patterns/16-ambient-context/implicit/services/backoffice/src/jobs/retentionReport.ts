import type { RoundRepository } from '../RoundRepository';

/** Nightly figures for the data retention report. Covers all operators. */
export function retentionReport(rounds: RoundRepository): { total: number; voided: number } {
  const all = rounds.unscoped();
  return {
    total: all.length,
    voided: all.filter((round) => round.voidedAt !== null).length,
  };
}
