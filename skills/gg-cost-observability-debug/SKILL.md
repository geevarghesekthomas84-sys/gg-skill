---
name: gg-cost-observability-debug
description: Use when diagnosing an error or regression in attribution of cloud spend to workloads.
---

# Debug attribution of cloud spend to workloads

Capture expected and actual behavior for attribution of cloud spend to workloads. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: cost reports identify owner and anomalous growth. Include idle resource and traffic spike in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
