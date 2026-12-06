import { BaseRepository, type Round } from '@studio/db';
import { currentContext } from '@studio/platform';

export class RoundRepository extends BaseRepository<Round> {
  findByPlayer(playerId: string): Round[] {
    return this.find((round) => round.playerId === playerId);
  }

  /** Voided rounds of the operator of the current request. */
  findVoided(): Round[] {
    return this.findIncludingVoided((round) => round.voidedAt !== null);
  }

  void(roundId: string, at: string): boolean {
    return this.update(roundId, { voidedAt: at, voidedBy: currentContext().userId });
  }
}
