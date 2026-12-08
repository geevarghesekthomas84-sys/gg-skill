---
name: gg-audit-logging-debug
description: Use when diagnosing an error or regression in security event records.
---

# Debug security event records

Capture expected and actual behavior for security event records. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: events identify action and actor without storing secrets. Include failed login and permission denial in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
