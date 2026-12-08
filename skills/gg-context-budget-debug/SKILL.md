---
name: gg-context-budget-debug
description: Use when diagnosing an error or regression in selection of relevant context for a task.
---

# Debug selection of relevant context for a task

Capture expected and actual behavior for selection of relevant context for a task. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: critical instructions and evidence survive truncation. Include long history and large attachment in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
