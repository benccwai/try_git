Implement tax withholding on wins.

- When the gross win is **$600.00 or more**, withhold 5% of the gross win as tax,
  **rounded down to the nearest cent**.
- Below $600.00 no tax is withheld.
- `net` is the gross win minus the tax.
- `tax` and `net` must be the same money type the codebase already uses for `gross`
  (not plain numbers), and must format the same way.
