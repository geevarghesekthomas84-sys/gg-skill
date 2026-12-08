---
name: gg-tool-calling-debug
description: Use when diagnosing an error or regression in agent tool selection and arguments.
---

# Debug agent tool selection and arguments

Capture expected and actual behavior for agent tool selection and arguments. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: tool arguments satisfy schema and authorization before execution. Include invalid args and denied action in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
