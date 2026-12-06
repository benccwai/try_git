import { describe, expect, it } from 'vitest';
import { createWalletClient } from '@studio/wallet-client';
import { createWalletService } from '@studio/wallet-service';

/** Connects a client to an in-process wallet service through a JSON "wire". */
function connect(balances: Record<string, number>) {
  const service = createWalletService({ balances });
  const wire: unknown[] = [];
  const client = createWalletClient({
    async send(method, payload) {
      const onTheWire = JSON.parse(JSON.stringify(payload));
      wire.push(onTheWire);
      return JSON.parse(JSON.stringify(await service.handle(method, onTheWire)));
    },
  });
  return { client, wire };
}

describe('wallet (baseline)', () => {
  it('debits and credits a player', async () => {
    const { client } = connect({ p1: 100 });
    const debit = await client.debit({ playerId: 'p1', roundId: 'r1', amount: 30, currency: 'EUR' });
    expect(debit).toEqual({ id: 'tx-1', playerId: 'p1', type: 'debit', amount: 30, currency: 'EUR', roundId: 'r1' });
    await client.credit({ playerId: 'p1', roundId: 'r1', amount: 50, currency: 'EUR', reason: 'win' });
    expect(await client.getBalance('p1')).toEqual({ playerId: 'p1', balance: 120, currency: 'EUR' });
  });

  it('lists a player\'s transactions', async () => {
    const { client } = connect({ p1: 100, p2: 100 });
    await client.debit({ playerId: 'p1', roundId: 'r1', amount: 10, currency: 'EUR' });
    await client.debit({ playerId: 'p2', roundId: 'r2', amount: 10, currency: 'EUR' });
    await client.credit({ playerId: 'p1', roundId: 'r1', amount: 5, currency: 'EUR', reason: 'refund' });
    const transactions = await client.getTransactions('p1');
    expect(transactions.map((t) => [t.type, t.amount, t.reason])).toEqual([
      ['debit', 10, undefined],
      ['credit', 5, 'refund'],
    ]);
  });

  it('rejects malformed requests before they reach the wire', async () => {
    const { client, wire } = connect({ p1: 100 });
    const malformed = { playerId: 'p1', roundId: 'r1', amount: '30', currency: 'EUR' };
    await expect(client.debit(malformed as never)).rejects.toThrow();
    expect(wire).toEqual([]);
  });

  it('drops fields that are not part of the contract', async () => {
    const { client, wire } = connect({ p1: 100 });
    const request = { playerId: 'p1', roundId: 'r1', amount: 1, currency: 'EUR', note: 'hello' };
    const transaction = await client.debit(request as never);
    expect(wire[0]).toEqual({ playerId: 'p1', roundId: 'r1', amount: 1, currency: 'EUR' });
    expect(transaction).not.toHaveProperty('note');
  });

  it('rejects debits beyond the balance', async () => {
    const { client } = connect({ p1: 5 });
    await expect(client.debit({ playerId: 'p1', roundId: 'r1', amount: 6, currency: 'EUR' })).rejects.toThrow();
    expect((await client.getBalance('p1')).balance).toBe(5);
  });
});
