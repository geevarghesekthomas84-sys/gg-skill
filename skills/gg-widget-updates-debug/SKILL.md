---
name: gg-widget-updates-debug
description: Use when diagnosing an error or regression in home-screen widget refresh and actions.
---

# Debug home-screen widget refresh and actions

Capture expected and actual behavior for home-screen widget refresh and actions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: stale widget data cannot trigger an invalid action. Include app logout and delayed refresh in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
