---
name: gg-authorization-debug
description: Use when diagnosing an error or regression in object-level access decisions.
---

# Debug object-level access decisions

Capture expected and actual behavior for object-level access decisions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: ownership is checked on every object operation. Include cross-account read and write in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
