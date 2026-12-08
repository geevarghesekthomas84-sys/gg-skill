---
name: gg-streaming-responses-debug
description: Use when diagnosing an error or regression in incremental API response delivery.
---

# Debug incremental API response delivery

Capture expected and actual behavior for incremental API response delivery. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: client cancellation releases server resources. Include large response and early disconnect in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
