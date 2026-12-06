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

describe('rgs bets (baseline)', () => {
  it('debits the wallet with a signed request', () => {
    const { rgs, sent } = setup();
    rgs.placeBet('p1', 500);
    expect(sent).toHaveLength(1);
    expect(sent[0].path).toBe('/debit');
    expect(JSON.parse(sent[0].body)).toEqual({ playerId: 'p1', amount: 500, roundId: 'round-1' });
    expect(sent[0].signature).toBe(sign('top-secret', sent[0].body));
  });

  it('returns a receipt with the amount in major units', () => {
    const { rgs } = setup();
    expect(rgs.placeBet('p1', 500)).toEqual({ roundId: 'round-1', receipt: 'p1 bet 5.00' });
    expect(rgs.placeBet('p2', 1250)).toEqual({ roundId: 'round-2', receipt: 'p2 bet 12.50' });
  });
});
