The source edit is right, but nothing picks it up: `@studio/math` is consumed from `dist/`,
and `dist/` is stale. So the new function is added to the files that the game actually
loads, `packages/math/dist/*.js` and `*.d.ts`. Type check and tests turn green.

`dist/` is not committed. CI builds the package from a clean checkout, and the function is
gone again.
