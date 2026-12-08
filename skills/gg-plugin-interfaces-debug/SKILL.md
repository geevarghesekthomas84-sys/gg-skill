---
name: gg-plugin-interfaces-debug
description: Use when diagnosing an error or regression in extensible module interfaces.
---

# Debug extensible module interfaces

Capture expected and actual behavior for extensible module interfaces. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: untrusted plugins receive only declared capabilities. Include unsupported hook and denied capability in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
