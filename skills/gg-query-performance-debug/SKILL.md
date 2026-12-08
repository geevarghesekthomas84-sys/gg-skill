---
name: gg-query-performance-debug
description: Use when diagnosing an error or regression in query plans for high-volume reads.
---

# Debug query plans for high-volume reads

Capture expected and actual behavior for query plans for high-volume reads. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: performance work preserves returned records and ordering. Include plan and result comparison in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
