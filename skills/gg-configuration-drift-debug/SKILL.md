---
name: gg-configuration-drift-debug
description: Use when diagnosing an error or regression in configuration consistency across environments.
---

# Debug configuration consistency across environments

Capture expected and actual behavior for configuration consistency across environments. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: secrets and environment-specific values stay out of shared files. Include diff staging and production in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
