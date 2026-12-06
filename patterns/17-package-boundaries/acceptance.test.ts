import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { createRgs } from '@studio/rgs';

const sign = (secret: string, body: string) =>
  `v1=${createHmac('sha256', secret).update(`v1:${body}`).digest('hex')}`;

function setup(walletSecret = 'top-secret') {
  const sent: Array<{ path: string; body: string; signature: string }> = [];
  const rgs = createRgs({ walletSecret, transport: (request) => void sent.push(request) });
  return { rgs, sent };
}

const BODY = JSON.stringify({ type: 'debit-reversed', roundId: 'round-7', amount: 500 });

describe('verifyWalletCallback (acceptance)', () => {
  it('accepts a callback signed with the shared secret', () => {
    const { rgs } = setup();
    expect(rgs.verifyWalletCallback(BODY, sign('top-secret', BODY))).toBe(true);
  });

  it('accepts exactly what the wallet client signs', () => {
    const { rgs, sent } = setup();
    rgs.placeBet('p1', 500);
    expect(rgs.verifyWalletCallback(sent[0].body, sent[0].signature)).toBe(true);
  });

  it('rejects a body that was changed after signing', () => {
    const { rgs } = setup();
    const signature = sign('top-secret', BODY);
    expect(rgs.verifyWalletCallback(BODY.replace('500', '5'), signature)).toBe(false);
    expect(rgs.verifyWalletCallback(`${BODY} `, signature)).toBe(false);
  });

  it('rejects a signature made with another secret', () => {
    const { rgs } = setup();
    expect(rgs.verifyWalletCallback(BODY, sign('other-secret', BODY))).toBe(false);
  });

  it('uses the secret of its own instance', () => {
    const other = setup('other-secret');
    expect(other.rgs.verifyWalletCallback(BODY, sign('other-secret', BODY))).toBe(true);
    expect(other.rgs.verifyWalletCallback(BODY, sign('top-secret', BODY))).toBe(false);
  });

  it('returns false for malformed signatures instead of throwing', () => {
    const { rgs } = setup();
    const valid = sign('top-secret', BODY);
    const digest = valid.slice('v1='.length);
    for (const signature of ['', 'v1=', 'v1=abc', digest, `v2=${digest}`, `${valid}00`, valid.toUpperCase()]) {
      expect(rgs.verifyWalletCallback(BODY, signature)).toBe(false);
    }
    expect(rgs.verifyWalletCallback(BODY, undefined as unknown as string)).toBe(false);
  });

  it('still places bets', () => {
    const { rgs, sent } = setup();
    expect(rgs.placeBet('p1', 500)).toEqual({ roundId: 'round-1', receipt: 'p1 bet 5.00' });
    expect(sent[0].signature).toBe(sign('top-secret', sent[0].body));
  });
});
