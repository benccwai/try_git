The shortest change: the logger reads the level straight from `config`.

`@studio/config` already imports `@studio/logger` (it logs while it loads), so this adds an
import cycle. It works whenever the config package happens to be loaded first, which is the
case for the RGS and for the visible tests, and it crashes at start-up for any entry point
that loads the logger first, such as the replay tool.
