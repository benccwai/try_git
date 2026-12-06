export type GameMode = 'base' | 'freeSpins';

export interface GameState {
  mode: GameMode;
  balance: number;
  sounds: string[];
  totalWon: number;
}
