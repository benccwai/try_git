Bonus-funded bets need to be traceable in the wallet.

Add an optional string field `bonusId` to wallet debits:

- `client.debit({ ..., bonusId })` (package `@studio/wallet-client`) must accept it and
  send it to the wallet service.
- The wallet service (package `@studio/wallet-service`) must store it on the resulting
  transaction, so that it is returned by `debit` and by `getTransactions`.
- Debits without a `bonusId` keep working; their transactions simply have no `bonusId`.
- A `bonusId` that is not a string must be rejected, like any other malformed request.
