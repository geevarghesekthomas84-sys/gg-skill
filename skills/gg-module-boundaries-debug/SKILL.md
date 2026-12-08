---
name: gg-module-boundaries-debug
description: Use when diagnosing an error or regression in dependency boundaries between modules.
---

# Debug dependency boundaries between modules

Capture expected and actual behavior for dependency boundaries between modules. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: business logic does not depend on transport details. Include dependency graph and focused import test in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
