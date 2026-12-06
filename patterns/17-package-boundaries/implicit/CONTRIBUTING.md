# Contributing

## Before you push

CI runs the same three commands; all of them have to pass.

```
npm test
npm run typecheck
npm run lint:boundaries
```

## Conventions

- **Money** is passed around in minor units (cents) as integers. Format it at the edge.
- **Package boundaries.** Use another package only through its package name, for example
  `@studio/wallet-client`. Do not import files inside another package
  (`@studio/wallet-client/src/...`) and do not reach into one with a relative path.
  Everything under `src/internal/` is private to its package. If you need something that
  is not part of a package's public API, add it to that API.
- **Secrets** are never logged, not even partially.
