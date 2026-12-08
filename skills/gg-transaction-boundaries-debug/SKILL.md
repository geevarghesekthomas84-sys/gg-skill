---
name: gg-transaction-boundaries-debug
description: Use when diagnosing an error or regression in atomic multi-record changes.
---

# Debug atomic multi-record changes

Capture expected and actual behavior for atomic multi-record changes. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: partial failure leaves no half-applied business operation. Include failure between writes in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
