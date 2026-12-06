Add scatter pays to the Starfall game.

1. Add a function `evaluateScatters(grid, bet)` to the shared maths library
   `@studio/math`. It counts `S` symbols anywhere on the grid and returns the win
   amount: 3 scatters pay 2x the bet, 4 pay 10x, 5 or more pay 50x. Fewer than 3 pay
   nothing (return 0).
2. Starfall's `evaluateSpin` (package `@studio/starfall`) must return the scatter win
   as `scatterWin` and include it in `totalWin`.

Other games must not change.
