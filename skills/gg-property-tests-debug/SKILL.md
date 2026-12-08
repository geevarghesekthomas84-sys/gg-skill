---
name: gg-property-tests-debug
description: Use when diagnosing an error or regression in generated invariant checks.
---

# Debug generated invariant checks

Capture expected and actual behavior for generated invariant checks. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: generators include boundary and shrinking cases. Include seed replay of a failure in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
