---
name: gg-data-contracts-debug
description: Use when diagnosing an error or regression in shared schemas between producers and consumers.
---

# Debug shared schemas between producers and consumers

Capture expected and actual behavior for shared schemas between producers and consumers. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: breaking field changes are detected before deployment. Include old consumer and missing field in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
