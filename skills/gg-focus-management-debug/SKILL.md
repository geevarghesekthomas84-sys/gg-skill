---
name: gg-focus-management-debug
description: Use when diagnosing an error or regression in focus after dialogs and route changes.
---

# Debug focus after dialogs and route changes

Capture expected and actual behavior for focus after dialogs and route changes. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: focus returns to the invoking control when a dialog closes. Include open close and Escape paths in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
