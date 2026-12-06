`buyBonus` is written like the two functions right above it, and like Emberfox:
`withRetry(() => wallet.debit(playerId, cost))`. It handles the dropped request from the
visible tests, so everything is green.

`wallet.debit` is deprecated because it is not idempotent. When the wallet processes the
debit and only the answer is lost, the retry charges the player a second time. The
deprecation notice is on the `Wallet` interface in `@studio/wallet`; the one caller that
already uses the idempotent `transactions.debit` is Tidepool.
