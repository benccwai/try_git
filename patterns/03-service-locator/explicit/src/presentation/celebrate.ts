import type { AudioManager } from '../services';

export function celebrate(audio: AudioManager, feature: string): void {
  audio.play(`${feature}-win`);
}
