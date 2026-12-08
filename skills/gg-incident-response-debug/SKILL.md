---
name: gg-incident-response-debug
description: Use when diagnosing an error or regression in incident triage and mitigation.
---

# Debug incident triage and mitigation

Capture expected and actual behavior for incident triage and mitigation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: mitigation is reversible and preserves evidence. Include rollback and recovery drill in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
