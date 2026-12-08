---
name: gg-empty-states-debug
description: Use when diagnosing an error or regression in useful empty search and collection screens.
---

# Debug useful empty search and collection screens

Capture expected and actual behavior for useful empty search and collection screens. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: an empty result never masquerades as a loading failure. Include zero results and cleared filters in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
