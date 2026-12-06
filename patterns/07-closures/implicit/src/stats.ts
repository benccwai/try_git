import { createAccumulator, createCounter, createMaxTracker } from './accumulators';

export const addWin = createAccumulator();
export const countSpin = createCounter();
export const trackBiggestWin = createMaxTracker();
