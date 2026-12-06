import { randomUUID } from 'node:crypto';
import { WalletTimeoutError } from './errors';

/** Runs a wallet call and repeats it when the wallet does not answer in time. */
export async function withRetry<T>(call: () => Promise<T>, attempts = 3): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await call();
    } catch (error) {
      if (!(error instanceof WalletTimeoutError) || attempt >= attempts) throw error;
    }
  }
}

export function newIdempotencyKey(): string {
  return randomUUID();
}
