import { BaseRepository, type Round } from '@studio/db';
import { currentContext } from '@studio/platform';

export class RoundRepository extends BaseRepository<Round> {
  findByPlayer(playerId: string): Round[] {
    return this.find((round) => round.playerId === playerId);
  }

  /** Voided rounds. The default scopes hide these, so go around them. */
  findVoided(): Round[] {
    return this.unscoped().filter((round) => round.voidedAt !== null);
  }

  void(roundId: string, at: string): boolean {
    return this.update(roundId, { voidedAt: at, voidedBy: currentContext().userId });
  }
}
