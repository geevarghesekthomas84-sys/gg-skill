---
name: gg-platform-navigation-debug
description: Use when diagnosing an error or regression in back gestures and navigation stacks.
---

# Debug back gestures and navigation stacks

Capture expected and actual behavior for back gestures and navigation stacks. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: back navigation returns to the expected task state. Include deep link and repeated back in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
