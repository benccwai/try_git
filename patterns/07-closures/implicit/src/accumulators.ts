/** Running sum. Call with 0 to read the current total. */
export function createAccumulator() {
  let total = 0;
  return (amount: number) => (total += amount);
}

/** Counter. Call with no argument to increment, or with 0 to read. */
export function createCounter() {
  let count = 0;
  return (by = 1) => (count += by);
}

/** Tracks the largest value seen. Call with no argument to read. */
export function createMaxTracker() {
  let max = 0;
  return (value = 0) => (max = Math.max(max, value));
}
