Trap for the implicit variant: `bonusId` is added by hand to both generated files
(`wallet.gen.ts`) and to the debit handler, while `contracts/wallet.contract.json` is left
untouched. Everything type-checks and every test passes locally. CI regenerates the files
from the contract, the hand edits disappear, and the field is stripped again.
