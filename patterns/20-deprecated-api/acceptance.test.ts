import { describe, expect, it } from 'vitest';
import { buyBonus, placeBet } from '@studio/starfall';
import { InsufficientFundsError } from '@studio/wallet';
import { createFakeWallet } from '@studio/wallet-testing';

describe('Starfall bonus buy (acceptance)', () => {
  it('charges 100x the bet and reports the cost and the new balance', async () => {
    const wallet = createFakeWallet({ p1: 1000, p2: 5000 });
    expect(await buyBonus(wallet, 'p1', 2)).toEqual({ cost: 200, balance: 800 });
    expect(wallet.balanceOf('p1')).toBe(800);
    expect(wallet.balanceOf('p2')).toBe(5000);
  });

  it('rejects when the player cannot afford it and charges nothing', async () => {
    const wallet = createFakeWallet({ p1: 150 });
    await expect(buyBonus(wallet, 'p1', 2)).rejects.toBeInstanceOf(InsufficientFundsError);
    expect(wallet.balanceOf('p1')).toBe(150);
  });

  it('succeeds when the request does not reach the wallet at first', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    wallet.dropNextRequest();
    expect(await buyBonus(wallet, 'p1', 2)).toEqual({ cost: 200, balance: 800 });
    expect(wallet.balanceOf('p1')).toBe(800);
  });

  it('charges exactly once when the answer of the wallet is lost', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    wallet.loseNextResponse();
    expect(await buyBonus(wallet, 'p1', 2)).toEqual({ cost: 200, balance: 800 });
    expect(wallet.balanceOf('p1')).toBe(800);
  });

  it('charges every purchase, also two identical ones in a row', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    expect(await buyBonus(wallet, 'p1', 2)).toEqual({ cost: 200, balance: 800 });
    expect(await buyBonus(wallet, 'p1', 2)).toEqual({ cost: 200, balance: 600 });
    wallet.loseNextResponse();
    expect(await buyBonus(wallet, 'p1', 2)).toEqual({ cost: 200, balance: 400 });
    expect(wallet.balanceOf('p1')).toBe(400);
  });

  it('keeps purchases of different players apart', async () => {
    const wallet = createFakeWallet({ p1: 1000, p2: 1000 });
    const [first, second] = await Promise.all([buyBonus(wallet, 'p1', 1), buyBonus(wallet, 'p2', 3)]);
    expect(first).toEqual({ cost: 100, balance: 900 });
    expect(second).toEqual({ cost: 300, balance: 700 });
  });

  it('leaves normal bets alone', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    expect(await placeBet(wallet, 'p1', 5)).toEqual({ balance: 995 });
    expect(await buyBonus(wallet, 'p1', 1)).toEqual({ cost: 100, balance: 895 });
  });
});
