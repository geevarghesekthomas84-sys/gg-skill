---
name: gg-data-quality-checks-debug
description: Use when diagnosing an error or regression in checks on incoming datasets.
---

# Debug checks on incoming datasets

Capture expected and actual behavior for checks on incoming datasets. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: rejected data is traceable to its source row. Include null key and distribution shift in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
