The signing function already exists inside the wallet client, and `receipts.ts` shows that a
file inside that package can simply be imported. So the RGS imports
`@studio/wallet-client/src/internal/signing`.

The behaviour is right and `npm test` and `npm run typecheck` are green. The boundary check
that CI runs (`npm run lint:boundaries`) fails: the older import in `receipts.ts` is on its
list of known violations, a new one is not.
