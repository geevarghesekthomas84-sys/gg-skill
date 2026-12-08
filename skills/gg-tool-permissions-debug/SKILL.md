---
name: gg-tool-permissions-debug
description: Use when diagnosing an error or regression in approval boundaries for agent actions.
---

# Debug approval boundaries for agent actions

Capture expected and actual behavior for approval boundaries for agent actions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: tool calls execute only within granted scope. Include read-only task and denied write in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
