import type { AudioManager } from '../services';

export function playIntro(audio: AudioManager, feature: string): void {
  audio.play(`${feature}-intro`);
}
