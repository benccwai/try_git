Support needs to see voided rounds in the back office.

Add `getVoidedRounds()` to the back office API (the object returned by
`createBackoffice(seed).as(context)` in `@studio/backoffice`).

- It returns the voided rounds of the requesting operator, most recently voided first.
- Each entry has exactly these fields: `{ roundId, playerId, bet, voidedAt, voidedBy }`.
- The existing endpoints must keep their behaviour.
