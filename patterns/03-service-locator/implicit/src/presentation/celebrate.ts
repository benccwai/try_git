import { GameContext } from '../GameContext';
import type { AudioManager } from '../services';

export function celebrate(feature: string): void {
  const audio = GameContext.services.get<AudioManager>('audio');
  audio.play(`${feature}-win`);
}
