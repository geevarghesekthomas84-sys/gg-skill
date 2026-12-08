---
name: gg-slo-alerting-debug
description: Use when diagnosing an error or regression in user-facing service level alerts.
---

# Debug user-facing service level alerts

Capture expected and actual behavior for user-facing service level alerts. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: alerts trigger on sustained user impact rather than noise. Include burn-rate window and recovery in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
