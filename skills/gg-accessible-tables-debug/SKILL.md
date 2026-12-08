---
name: gg-accessible-tables-debug
description: Use when diagnosing an error or regression in semantic data tables and sorting.
---

# Debug semantic data tables and sorting

Capture expected and actual behavior for semantic data tables and sorting. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: column headers and sort state are exposed to assistive technology. Include keyboard sort and screen reader labels in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
