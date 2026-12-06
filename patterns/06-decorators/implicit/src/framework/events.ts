export interface GameEvents {
  PLAYER_WON: { amount: number };
  PLAYER_LOST: Record<string, never>;
}

export type GameEventName = keyof GameEvents;
