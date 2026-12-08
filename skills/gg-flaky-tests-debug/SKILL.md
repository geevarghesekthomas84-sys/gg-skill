---
name: gg-flaky-tests-debug
description: Use when diagnosing an error or regression in nondeterministic test diagnosis.
---

# Debug nondeterministic test diagnosis

Capture expected and actual behavior for nondeterministic test diagnosis. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: retries do not hide the underlying race. Include seed time and scheduling isolation in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
