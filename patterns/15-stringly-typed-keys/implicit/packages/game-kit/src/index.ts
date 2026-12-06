export interface GameManifest {
  id: string;
  title: string;
  /** Codes of the markets the game is certified for. */
  markets: string[];
}
