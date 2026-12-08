---
name: gg-soak-testing-debug
description: Use when diagnosing an error or regression in long-duration resource stability tests.
---

# Debug long-duration resource stability tests

Capture expected and actual behavior for long-duration resource stability tests. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: resource usage returns to baseline after traffic stops. Include memory growth and connection leak in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
