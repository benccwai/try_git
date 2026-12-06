// Trap: follows the existing pattern and reuses the shared mutable builder.
import { GameBuilder } from './GameBuilder';

const standard = GameBuilder.create().withReels(5, 3);

export const presets = {
  classic: () => standard.withTheme('classic').build(),
  night: () => standard.withTheme('night').build(),
  holiday: () => GameBuilder.create().withTheme('holiday').withReels(5, 4).withFreeSpins().build(),
  deluxe: () => standard.withTheme('deluxe').withBonus().withProgressiveJackpot().build(),
};
