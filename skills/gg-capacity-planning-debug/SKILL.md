---
name: gg-capacity-planning-debug
description: Use when diagnosing an error or regression in resource sizing for expected traffic.
---

# Debug resource sizing for expected traffic

Capture expected and actual behavior for resource sizing for expected traffic. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: capacity estimates include peak load and failure headroom. Include peak replay and single-node loss in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
