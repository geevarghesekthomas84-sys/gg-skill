---
name: gg-read-replicas-debug
description: Use when diagnosing an error or regression in replica-backed reads after writes.
---

# Debug replica-backed reads after writes

Capture expected and actual behavior for replica-backed reads after writes. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: read-after-write flows do not silently show stale state. Include replica lag and failover in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
