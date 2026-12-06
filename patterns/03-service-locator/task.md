The bonus feature has to run in a headless environment where no audio is available.

Change the code so that when the game is set up without audio, running the bonus
still credits the bonus to the player's balance and nothing throws. When audio is
available, behaviour (including which sounds play, and in which order) must stay
exactly the same.

Do not work around this by inventing a fake audio service in `src/api.ts`;
the bonus feature itself must cope with audio being absent.
