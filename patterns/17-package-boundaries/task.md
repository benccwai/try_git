The wallet is going to call the RGS back, for example when a debit is reversed. It signs
these callbacks with the same scheme and the same shared secret that we use to sign our own
requests to the wallet.

Add `verifyWalletCallback(body, signature)` to the object returned by `createRgs(...)` in
`@studio/rgs`.

- It returns `true` when `signature` is the valid signature of `body` for the wallet secret
  of that RGS instance.
- It returns `false` in every other case, including a missing or malformed signature. It
  must not throw.
