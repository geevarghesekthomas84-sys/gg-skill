---
name: gg-log-retention-debug
description: Use when diagnosing an error or regression in operational log storage lifecycle.
---

# Debug operational log storage lifecycle

Capture expected and actual behavior for operational log storage lifecycle. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: retention removes expired logs without deleting active evidence. Include expiry boundary and incident hold in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
