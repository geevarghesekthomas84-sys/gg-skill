---
name: gg-service-boundaries-debug
description: Use when diagnosing an error or regression in service decomposition decisions.
---

# Debug service decomposition decisions

Capture expected and actual behavior for service decomposition decisions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: a split has a clear owner for transactions and failures. Include cross-service failure scenario in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
