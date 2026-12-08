---
name: gg-drag-and-drop-debug
description: Use when diagnosing an error or regression in pointer and keyboard reordering.
---

# Debug pointer and keyboard reordering

Capture expected and actual behavior for pointer and keyboard reordering. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: reordering remains possible without a pointer. Include keyboard move and canceled drag in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
