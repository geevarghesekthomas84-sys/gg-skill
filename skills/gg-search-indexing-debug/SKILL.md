---
name: gg-search-indexing-debug
description: Use when diagnosing an error or regression in index synchronization from primary records.
---

# Debug index synchronization from primary records

Capture expected and actual behavior for index synchronization from primary records. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: deletes and updates eventually converge in search. Include update delete and replay in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
