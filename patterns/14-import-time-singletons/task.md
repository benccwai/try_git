Make the log level configurable.

- Add a `STUDIO_LOG_LEVEL` setting to the studio configuration. Valid values are
  `debug`, `info`, `warn` and `error`; when it is not set the level is `info`.
- Loggers must only emit messages at or above the configured level.
- This must work from every entry point: the RGS service (`@studio/rgs`) and the
  replay tool (`@studio/replay`).
