---
name: gg-schema-migrations-debug
description: Use when diagnosing an error or regression in backward-compatible database migrations.
---

# Debug backward-compatible database migrations

Capture expected and actual behavior for backward-compatible database migrations. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: old and new application versions coexist during rollout. Include mixed-version read and write in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
