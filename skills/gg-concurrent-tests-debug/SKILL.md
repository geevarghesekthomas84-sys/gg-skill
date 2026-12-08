---
name: gg-concurrent-tests-debug
description: Use when diagnosing an error or regression in race and interleaving regression tests.
---

# Debug race and interleaving regression tests

Capture expected and actual behavior for race and interleaving regression tests. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: the test fails for the harmful interleaving. Include parallel writes and lock contention in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
