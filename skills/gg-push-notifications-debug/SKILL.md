---
name: gg-push-notifications-debug
description: Use when diagnosing an error or regression in push delivery and navigation.
---

# Debug push delivery and navigation

Capture expected and actual behavior for push delivery and navigation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: duplicate pushes do not create duplicate actions. Include permission denied and repeated payload in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
