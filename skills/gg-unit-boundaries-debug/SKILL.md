---
name: gg-unit-boundaries-debug
description: Use when diagnosing an error or regression in pure business logic tests.
---

# Debug pure business logic tests

Capture expected and actual behavior for pure business logic tests. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: tests assert public results rather than internal call order. Include boundary and invalid inputs in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
