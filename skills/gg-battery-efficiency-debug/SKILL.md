---
name: gg-battery-efficiency-debug
description: Use when diagnosing an error or regression in background work and battery use.
---

# Debug background work and battery use

Capture expected and actual behavior for background work and battery use. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: background polling stops when no longer needed. Include foreground background transition in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
