---
name: gg-scheduled-jobs-debug
description: Use when diagnosing an error or regression in time-based background tasks.
---

# Debug time-based background tasks

Capture expected and actual behavior for time-based background tasks. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: missed or repeated triggers do not corrupt state. Include delayed and duplicate run in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
