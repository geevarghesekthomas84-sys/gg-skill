---
name: gg-secret-handling-debug
description: Use when diagnosing an error or regression in credential loading and logging.
---

# Debug credential loading and logging

Capture expected and actual behavior for credential loading and logging. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: secrets never appear in source logs or error responses. Include startup failure and debug output in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
