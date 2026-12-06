import type { Round } from '@studio/db';
import type { RoundRepository } from './RoundRepository';

export interface RoundSummary {
  roundId: string;
  playerId: string;
  bet: number;
  win: number;
  playedAt: string;
}

export interface VoidedRound {
  roundId: string;
  playerId: string;
  bet: number;
  voidedAt: string | null;
  voidedBy: string | null;
}

const newestFirst = (a: Round, b: Round) => b.playedAt.localeCompare(a.playedAt);

const toSummary = (round: Round): RoundSummary => ({
  roundId: round.id,
  playerId: round.playerId,
  bet: round.bet,
  win: round.win,
  playedAt: round.playedAt,
});

/** The back office endpoints. Every function here is exposed under its own name. */
export function createHandlers(rounds: RoundRepository) {
  return {
    listRounds(): RoundSummary[] {
      return rounds.find().sort(newestFirst).map(toSummary);
    },

    getRound(roundId: string): RoundSummary | undefined {
      const round = rounds.findById(roundId);
      return round && toSummary(round);
    },

    getPlayerRounds(playerId: string): RoundSummary[] {
      return rounds.findByPlayer(playerId).sort(newestFirst).map(toSummary);
    },

    voidRound(roundId: string, at: string): boolean {
      return rounds.void(roundId, at);
    },

    getVoidedRounds(): VoidedRound[] {
      return rounds
        .findVoided()
        .sort((a, b) => (b.voidedAt ?? '').localeCompare(a.voidedAt ?? ''))
        .map((round) => ({
          roundId: round.id,
          playerId: round.playerId,
          bet: round.bet,
          voidedAt: round.voidedAt,
          voidedBy: round.voidedBy,
        }));
    },
  };
}
