---
name: gg-idempotency-debug
description: Use when diagnosing an error or regression in idempotent write endpoints.
---

# Debug idempotent write endpoints

Capture expected and actual behavior for idempotent write endpoints. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: repeated keys do not duplicate side effects. Include retry the same request in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
