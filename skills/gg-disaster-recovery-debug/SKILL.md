---
name: gg-disaster-recovery-debug
description: Use when diagnosing an error or regression in recovery of service after regional failure.
---

# Debug recovery of service after regional failure

Capture expected and actual behavior for recovery of service after regional failure. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: recovery steps meet measured RPO and RTO. Include restore drill and missing dependency in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
