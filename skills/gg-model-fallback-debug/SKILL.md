---
name: gg-model-fallback-debug
description: Use when diagnosing an error or regression in failover between model providers.
---

# Debug failover between model providers

Capture expected and actual behavior for failover between model providers. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: fallback preserves the task contract and privacy scope. Include provider outage and incompatible output in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
