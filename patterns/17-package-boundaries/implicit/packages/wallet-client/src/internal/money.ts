/** Formats an amount in minor units for display, for example 1250 -> "12.50". */
export function formatMinor(amount: number): string {
  return (amount / 100).toFixed(2);
}
