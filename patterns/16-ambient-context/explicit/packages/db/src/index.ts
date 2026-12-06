export interface Round {
  id: string;
  operatorId: string;
  playerId: string;
  bet: number;
  win: number;
  playedAt: string;
  /** Set when support voids the round. Voided rounds are kept for the regulator. */
  voidedAt: string | null;
  voidedBy: string | null;
}

export interface Seed {
  rounds: Round[];
}

/** Plain tables. Queries state their own filters, including the operator. */
export interface Database {
  rounds: Round[];
}

export function createDatabase(seed: Seed): Database {
  return { rounds: seed.rounds.map((round) => ({ ...round })) };
}
