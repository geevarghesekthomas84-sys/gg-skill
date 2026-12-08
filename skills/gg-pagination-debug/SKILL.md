---
name: gg-pagination-debug
description: Use when diagnosing an error or regression in cursor pagination of changing collections.
---

# Debug cursor pagination of changing collections

Capture expected and actual behavior for cursor pagination of changing collections. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: items are not silently skipped or repeated across pages. Include insert between page requests in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
