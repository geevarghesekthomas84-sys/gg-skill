---
name: gg-concurrency-control-debug
description: Use when diagnosing an error or regression in concurrent updates to shared state.
---

# Debug concurrent updates to shared state

Capture expected and actual behavior for concurrent updates to shared state. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: lost updates are detected or prevented. Include parallel update collision in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
