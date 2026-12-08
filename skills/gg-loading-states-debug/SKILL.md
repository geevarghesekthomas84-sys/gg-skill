---
name: gg-loading-states-debug
description: Use when diagnosing an error or regression in loading progress and pending actions.
---

# Debug loading progress and pending actions

Capture expected and actual behavior for loading progress and pending actions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: repeated input cannot submit the same action twice. Include slow and failed responses in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
