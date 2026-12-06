Bug report:

> When two players are playing at the same time, their statistics get mixed up:
> each player's session summary includes the other player's wins and spins.

Fix it so every session returned by `createSession()` tracks its own total win, spin
count and biggest win, independently of any other session. A single session must keep
behaving as it does today.
