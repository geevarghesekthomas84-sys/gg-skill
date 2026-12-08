---
name: gg-configuration-ownership-debug
description: Use when diagnosing an error or regression in configuration defaults and precedence.
---

# Debug configuration defaults and precedence

Capture expected and actual behavior for configuration defaults and precedence. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: deployment overrides are visible and validated. Include missing value and conflicting source in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
