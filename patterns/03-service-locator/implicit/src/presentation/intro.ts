import { GameContext } from '../GameContext';
import type { AudioManager } from '../services';

export function playIntro(feature: string): void {
  GameContext.services.get<AudioManager>('audio').play(`${feature}-intro`);
}
