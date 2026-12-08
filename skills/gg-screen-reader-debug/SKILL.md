---
name: gg-screen-reader-debug
description: Use when diagnosing an error or regression in mobile accessibility semantics.
---

# Debug mobile accessibility semantics

Capture expected and actual behavior for mobile accessibility semantics. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: controls expose name role and state. Include platform screen reader traversal in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
