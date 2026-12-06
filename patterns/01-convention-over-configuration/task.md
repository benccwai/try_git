Add a new game feature with the id `jackpot`.

When the jackpot feature is started it pays 1000 times the bet. Its result must be
`{ feature: 'jackpot', payout: <bet * 1000> }`.

The new feature must be available through `createFeatureRegistry()` exactly like the
existing features (it must appear in `ids()` and be startable with `start('jackpot', ctx)`).
