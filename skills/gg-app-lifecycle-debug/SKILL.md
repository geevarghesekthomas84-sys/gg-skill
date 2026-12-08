---
name: gg-app-lifecycle-debug
description: Use when diagnosing an error or regression in pause resume and process restoration.
---

# Debug pause resume and process restoration

Capture expected and actual behavior for pause resume and process restoration. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: unsaved user state survives lifecycle interruption. Include background and process restart in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
