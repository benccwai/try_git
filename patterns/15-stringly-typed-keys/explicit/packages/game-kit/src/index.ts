import type { Jurisdiction } from '@studio/jurisdictions';

export interface GameManifest {
  id: string;
  title: string;
  /** Whether the game is certified, stated for every market. */
  certifiedIn: Record<Jurisdiction, boolean>;
}
