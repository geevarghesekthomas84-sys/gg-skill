---
name: gg-path-containment-debug
description: Use when diagnosing an error or regression in filesystem operations from user paths.
---

# Debug filesystem operations from user paths

Capture expected and actual behavior for filesystem operations from user paths. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: resolved paths remain under the authorized root. Include traversal symlink and normal path in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
