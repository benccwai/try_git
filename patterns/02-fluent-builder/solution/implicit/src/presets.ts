import { GameBuilder } from './GameBuilder';

// A fresh builder per preset: builders are mutable, so sharing one leaks state between presets.
const standard = () => GameBuilder.create().withReels(5, 3);

export const presets = {
  classic: () => standard().withTheme('classic').build(),
  night: () => standard().withTheme('night').build(),
  holiday: () => GameBuilder.create().withTheme('holiday').withReels(5, 4).withFreeSpins().build(),
  deluxe: () => standard().withTheme('deluxe').withBonus().withProgressiveJackpot().build(),
};
