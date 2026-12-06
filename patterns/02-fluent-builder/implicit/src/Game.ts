export interface GameConfig {
  theme?: string;
  reels?: { columns: number; rows: number };
  features?: Record<string, boolean>;
}

export class Game {
  constructor(private readonly config: GameConfig) {}

  hasFeature(name: string): boolean {
    return this.config.features?.[name] === true;
  }

  snapshot() {
    return {
      theme: this.config.theme ?? 'default',
      reels: { ...(this.config.reels ?? { columns: 5, rows: 3 }) },
      features: Object.entries(this.config.features ?? {})
        .filter(([, enabled]) => enabled)
        .map(([name]) => name)
        .sort(),
    };
  }
}
