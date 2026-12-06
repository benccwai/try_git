Add a bonus buy to Starfall: `buyBonus(wallet, playerId, bet)`, exported from
`@studio/starfall`.

- It costs 100× the bet. The cost is debited from the player's wallet.
- It resolves to `{ cost, balance }`: what was charged and the balance after the charge.
- When the player cannot afford it, it rejects with the wallet's `InsufficientFundsError`
  and nothing is charged.
- The wallet is a network service. A call can time out although the wallet has processed
  it. `buyBonus` must still succeed in that case, and the player must be charged exactly
  once per purchase.
