import { BaseRepository, type Round } from '@studio/db';
import { currentContext } from '@studio/platform';

export class RoundRepository extends BaseRepository<Round> {
  findByPlayer(playerId: string): Round[] {
    return this.find((round) => round.playerId === playerId);
  }

  void(roundId: string, at: string): boolean {
    return this.update(roundId, { voidedAt: at, voidedBy: currentContext().userId });
  }
}
