---
name: gg-crash-recovery-debug
description: Use when diagnosing an error or regression in recovery after application crashes.
---

# Debug recovery after application crashes

Capture expected and actual behavior for recovery after application crashes. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: incomplete writes do not become accepted records. Include kill during save in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
