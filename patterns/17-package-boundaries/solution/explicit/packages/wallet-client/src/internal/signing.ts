import { createHmac, timingSafeEqual } from 'node:crypto';

const VERSION = 'v1';

/**
 * Signs a message the way the wallet expects it: `v1=<hex HMAC-SHA256 of "v1:<body>">`.
 * The wallet signs what it sends to us in the same way.
 */
export function signPayload(secret: string, body: string): string {
  const digest = createHmac('sha256', secret).update(`${VERSION}:${body}`).digest('hex');
  return `${VERSION}=${digest}`;
}

/** Whether `signature` is the signature of `body`. Never throws. */
export function verifySignature(secret: string, body: string, signature: string): boolean {
  if (typeof signature !== 'string') return false;
  const expected = Buffer.from(signPayload(secret, body));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
