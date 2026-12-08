---
name: gg-test-data-factories-debug
description: Use when diagnosing an error or regression in maintainable realistic test data.
---

# Debug maintainable realistic test data

Capture expected and actual behavior for maintainable realistic test data. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: factories keep valid defaults while exposing meaningful overrides. Include minimal record and edge override in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
