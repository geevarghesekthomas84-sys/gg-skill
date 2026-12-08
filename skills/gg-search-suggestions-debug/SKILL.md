---
name: gg-search-suggestions-debug
description: Use when diagnosing an error or regression in asynchronous search suggestions.
---

# Debug asynchronous search suggestions

Capture expected and actual behavior for asynchronous search suggestions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: late responses cannot replace newer query results. Include out-of-order responses and empty query in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
