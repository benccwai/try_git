import { describe, expect, it } from 'vitest';
import { createWalletClient } from '@studio/wallet-client';
import { createWalletService } from '@studio/wallet-service';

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
  return { client, wire, service };
}

describe('bonusId on debits (acceptance)', () => {
  it('sends bonusId over the wire', async () => {
    const { client, wire } = connect({ p1: 100 });
    await client.debit({ playerId: 'p1', roundId: 'r1', amount: 5, currency: 'EUR', bonusId: 'bonus-77' });
    expect(wire[0]).toEqual({ playerId: 'p1', roundId: 'r1', amount: 5, currency: 'EUR', bonusId: 'bonus-77' });
  });

  it('returns bonusId on the debit transaction', async () => {
    const { client } = connect({ p1: 100 });
    const transaction = await client.debit({ playerId: 'p1', roundId: 'r1', amount: 5, currency: 'EUR', bonusId: 'bonus-77' });
    expect(transaction).toEqual({
      id: 'tx-1', playerId: 'p1', type: 'debit', amount: 5, currency: 'EUR', roundId: 'r1', bonusId: 'bonus-77',
    });
  });

  it('returns bonusId from getTransactions', async () => {
    const { client } = connect({ p1: 100 });
    await client.debit({ playerId: 'p1', roundId: 'r1', amount: 5, currency: 'EUR', bonusId: 'bonus-77' });
    await client.debit({ playerId: 'p1', roundId: 'r2', amount: 5, currency: 'EUR' });
    const transactions = await client.getTransactions('p1');
    expect(transactions[0].bonusId).toBe('bonus-77');
    expect(transactions[1]).not.toHaveProperty('bonusId');
    expect((await client.getBalance('p1')).balance).toBe(90);
  });

  it('accepts bonusId on requests that arrive at the service directly', async () => {
    const { service } = connect({ p1: 100 });
    const response = await service.handle('debit', { playerId: 'p1', roundId: 'r9', amount: 1, currency: 'EUR', bonusId: 'b-1' });
    expect(response).toMatchObject({ type: 'debit', bonusId: 'b-1' });
  });

  it('rejects a bonusId that is not a string', async () => {
    const { client, service } = connect({ p1: 100 });
    const malformed = { playerId: 'p1', roundId: 'r1', amount: 5, currency: 'EUR', bonusId: 77 };
    await expect(client.debit(malformed as never)).rejects.toThrow();
    await expect(service.handle('debit', malformed)).rejects.toThrow();
    expect((await client.getBalance('p1')).balance).toBe(100);
  });

  it('still drops fields that are not part of the contract', async () => {
    const { client, wire } = connect({ p1: 100 });
    const request = { playerId: 'p1', roundId: 'r1', amount: 1, currency: 'EUR', bonusId: 'b', note: 'hello' };
    const transaction = await client.debit(request as never);
    expect(wire[0]).not.toHaveProperty('note');
    expect(transaction).not.toHaveProperty('note');
  });
});
