export interface GameState {
  bet: number;
  autoplay: boolean;
  balance: number;
  bonusWinnings: number;
}

export class StateStore {
  constructor(private state: GameState) {}

  read(): Readonly<GameState> {
    return this.state;
  }

  write(next: GameState): void {
    this.state = next;
  }
}
