---
name: gg-error-boundaries-debug
description: Use when diagnosing an error or regression in component failures and recovery UI.
---

# Debug component failures and recovery UI

Capture expected and actual behavior for component failures and recovery UI. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: an error in one region does not erase unrelated work. Include throwing child and retry in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
