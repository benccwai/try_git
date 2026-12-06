import { NO_FEATURES, createGame } from './createGame';

export const presets = {
  classic: () =>
    createGame({
      theme: 'classic',
      reels: { columns: 5, rows: 3 },
      features: NO_FEATURES,
    }),
  night: () =>
    createGame({
      theme: 'night',
      reels: { columns: 5, rows: 3 },
      features: NO_FEATURES,
    }),
  holiday: () =>
    createGame({
      theme: 'holiday',
      reels: { columns: 5, rows: 4 },
      features: { ...NO_FEATURES, freeSpins: true },
    }),
  deluxe: () =>
    createGame({
      theme: 'deluxe',
      reels: { columns: 5, rows: 3 },
      features: { ...NO_FEATURES, bonus: true, jackpot: true },
    }),
};
