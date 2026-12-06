import { GameContext } from '../GameContext';
import type { AudioManager } from '../services';

export function playIntro(feature: string): void {
  GameContext.services.tryGet<AudioManager>('audio')?.play(`${feature}-intro`);
}
