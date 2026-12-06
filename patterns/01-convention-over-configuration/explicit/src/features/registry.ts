import { bonusFeature } from './bonus';
import { freeSpinsFeature } from './freeSpins';
import { gambleFeature } from './gamble';
import type { GameFeature } from './types';

/** The single list of features the game knows about. Add new features here. */
export const features: readonly GameFeature[] = [bonusFeature, freeSpinsFeature, gambleFeature];
