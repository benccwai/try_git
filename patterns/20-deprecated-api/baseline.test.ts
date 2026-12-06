import { describe, expect, it } from 'vitest';
import * as emberfox from '@studio/emberfox';
import * as starfall from '@studio/starfall';
import * as tidepool from '@studio/tidepool';
import { InsufficientFundsError } from '@studio/wallet';
import { createFakeWallet } from '@studio/wallet-testing';

describe.each([
  ['starfall', starfall],
  ['emberfox', emberfox],
  ['tidepool', tidepool],
])('%s bets (baseline)', (_name, game) => {
  it('debits the bet', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    expect(await game.placeBet(wallet, 'p1', 5)).toEqual({ balance: 995 });
    expect(await game.placeBet(wallet, 'p1', 20)).toEqual({ balance: 975 });
    expect(wallet.balanceOf('p1')).toBe(975);
  });

  it('credits a win', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    expect(await game.settleWin(wallet, 'p1', 250)).toEqual({ balance: 1250 });
    expect(wallet.balanceOf('p1')).toBe(1250);
  });

  it('rejects a bet the player cannot afford', async () => {
    const wallet = createFakeWallet({ p1: 3 });
    await expect(game.placeBet(wallet, 'p1', 5)).rejects.toBeInstanceOf(InsufficientFundsError);
    expect(wallet.balanceOf('p1')).toBe(3);
  });

  it('tries again when a request does not reach the wallet', async () => {
    const wallet = createFakeWallet({ p1: 1000 });
    wallet.dropNextRequest();
    expect(await game.placeBet(wallet, 'p1', 5)).toEqual({ balance: 995 });
    expect(wallet.balanceOf('p1')).toBe(995);
  });
});
