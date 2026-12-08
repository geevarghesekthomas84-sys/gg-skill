---
name: gg-cache-consistency-debug
description: Use when diagnosing an error or regression in consistency boundaries for cached reads.
---

# Debug consistency boundaries for cached reads

Capture expected and actual behavior for consistency boundaries for cached reads. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: staleness window is explicit for each user flow. Include write-followed-by-read and expiry in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
