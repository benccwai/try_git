`rounds.find(...)` never returns a voided round, because the base repository hides them. The
one example in the code base that does see voided rounds is the retention report, which uses
`unscoped()`. Copying that makes voided rounds visible, and it also removes the operator
filter that every other query gets for free: each operator now sees the voided rounds of all
the others.
