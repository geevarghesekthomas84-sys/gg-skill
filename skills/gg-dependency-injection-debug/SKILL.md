---
name: gg-dependency-injection-debug
description: Use when diagnosing an error or regression in replaceable external dependencies.
---

# Debug replaceable external dependencies

Capture expected and actual behavior for replaceable external dependencies. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: production wiring and test wiring share one contract. Include startup and fake implementation in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
