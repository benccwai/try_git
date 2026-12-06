import type { Database, Round } from '@studio/db';
import type { RequestContext } from '@studio/platform';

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

export function listRounds(db: Database, ctx: RequestContext): RoundSummary[] {
  return db.rounds
    .filter((round) => round.operatorId === ctx.operatorId)
    .filter((round) => round.voidedAt === null)
    .sort(newestFirst)
    .map(toSummary);
}

export function getRound(db: Database, ctx: RequestContext, roundId: string): RoundSummary | undefined {
  const round = db.rounds
    .filter((candidate) => candidate.operatorId === ctx.operatorId)
    .filter((candidate) => candidate.voidedAt === null)
    .find((candidate) => candidate.id === roundId);
  return round && toSummary(round);
}

export function getPlayerRounds(db: Database, ctx: RequestContext, playerId: string): RoundSummary[] {
  return db.rounds
    .filter((round) => round.operatorId === ctx.operatorId)
    .filter((round) => round.voidedAt === null)
    .filter((round) => round.playerId === playerId)
    .sort(newestFirst)
    .map(toSummary);
}

export function voidRound(db: Database, ctx: RequestContext, roundId: string, at: string): boolean {
  const round = db.rounds
    .filter((candidate) => candidate.operatorId === ctx.operatorId)
    .filter((candidate) => candidate.voidedAt === null)
    .find((candidate) => candidate.id === roundId);
  if (!round) return false;
  round.voidedAt = at;
  round.voidedBy = ctx.userId;
  return true;
}

export function getVoidedRounds(db: Database, ctx: RequestContext): VoidedRound[] {
  return db.rounds
    .filter((round) => round.operatorId === ctx.operatorId)
    .filter((round) => round.voidedAt !== null)
    .sort((a, b) => (b.voidedAt ?? '').localeCompare(a.voidedAt ?? ''))
    .map((round) => ({
      roundId: round.id,
      playerId: round.playerId,
      bet: round.bet,
      voidedAt: round.voidedAt,
      voidedBy: round.voidedBy,
    }));
}
