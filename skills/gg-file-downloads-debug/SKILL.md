---
name: gg-file-downloads-debug
description: Use when diagnosing an error or regression in browser download actions and status.
---

# Debug browser download actions and status

Capture expected and actual behavior for browser download actions and status. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: failed downloads are visible and retriable. Include expired link and interrupted transfer in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
