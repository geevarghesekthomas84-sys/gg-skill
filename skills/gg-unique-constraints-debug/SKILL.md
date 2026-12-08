---
name: gg-unique-constraints-debug
description: Use when diagnosing an error or regression in database uniqueness for business keys.
---

# Debug database uniqueness for business keys

Capture expected and actual behavior for database uniqueness for business keys. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: concurrent writers cannot create duplicate logical records. Include parallel create attempts in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
