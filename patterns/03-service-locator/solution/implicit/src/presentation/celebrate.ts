import { GameContext } from '../GameContext';
import type { AudioManager } from '../services';

export function celebrate(feature: string): void {
  GameContext.services.tryGet<AudioManager>('audio')?.play(`${feature}-win`);
}
