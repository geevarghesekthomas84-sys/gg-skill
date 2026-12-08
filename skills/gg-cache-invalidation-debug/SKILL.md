---
name: gg-cache-invalidation-debug
description: Use when diagnosing an error or regression in derived data cache freshness.
---

# Debug derived data cache freshness

Capture expected and actual behavior for derived data cache freshness. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: mutations invalidate every affected cache key. Include write then read through cache in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
