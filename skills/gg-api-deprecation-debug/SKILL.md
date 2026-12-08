---
name: gg-api-deprecation-debug
description: Use when diagnosing an error or regression in public endpoint retirement.
---

# Debug public endpoint retirement

Capture expected and actual behavior for public endpoint retirement. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: consumers have a verified migration path before removal. Include old client telemetry and sunset response in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
