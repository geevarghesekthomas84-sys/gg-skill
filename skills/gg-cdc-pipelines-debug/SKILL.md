---
name: gg-cdc-pipelines-debug
description: Use when diagnosing an error or regression in change-data-capture consumers.
---

# Debug change-data-capture consumers

Capture expected and actual behavior for change-data-capture consumers. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: replayed events cannot corrupt materialized state. Include duplicate and out-of-order change in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
