---
name: gg-time-series-rollups-debug
description: Use when diagnosing an error or regression in aggregated time-series data.
---

# Debug aggregated time-series data

Capture expected and actual behavior for aggregated time-series data. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: rollups preserve boundary and timezone semantics. Include late event and daylight-saving change in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
