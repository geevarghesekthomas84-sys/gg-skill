---
name: gg-command-query-separation-debug
description: Use when diagnosing an error or regression in separate read and write models.
---

# Debug separate read and write models

Capture expected and actual behavior for separate read and write models. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: read projections cannot authorize a write alone. Include stale projection and denied command in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
