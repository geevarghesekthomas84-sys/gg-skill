---
name: gg-saga-compensation-debug
description: Use when diagnosing an error or regression in multi-step distributed transactions.
---

# Debug multi-step distributed transactions

Capture expected and actual behavior for multi-step distributed transactions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: partial completion has a defined recovery path. Include failure after external side effect in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
