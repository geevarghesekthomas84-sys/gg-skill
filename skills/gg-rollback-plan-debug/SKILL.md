---
name: gg-rollback-plan-debug
description: Use when diagnosing an error or regression in reversible deployment changes.
---

# Debug reversible deployment changes

Capture expected and actual behavior for reversible deployment changes. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: rollback remains possible after schema and code changes. Include rehearse previous release in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
