Add a loyalty feature named `loyalty`.

- Every `PLAYER_WON` event awards the player 1 loyalty point.
- A single win of 500 or more awards 5 extra points (6 in total for that win).
- `PLAYER_LOST` events do not change loyalty points.
- `game.getFeatureState('loyalty')` must return `{ points: <number> }`.

The existing features must keep working.
