---
name: gg-optimistic-ui-debug
description: Use when diagnosing an error or regression in immediate UI updates before server confirmation.
---

# Debug immediate UI updates before server confirmation

Capture expected and actual behavior for immediate UI updates before server confirmation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: a failed mutation restores the correct prior state. Include concurrent edits and rejected response in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
