import { createHmac } from 'node:crypto';

const VERSION = 'v1';

/**
 * Signs a message the way the wallet expects it: `v1=<hex HMAC-SHA256 of "v1:<body>">`.
 * The wallet signs what it sends to us in the same way.
 */
export function signPayload(secret: string, body: string): string {
  const digest = createHmac('sha256', secret).update(`${VERSION}:${body}`).digest('hex');
  return `${VERSION}=${digest}`;
}
