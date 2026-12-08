---
name: gg-materialized-views-debug
description: Use when diagnosing an error or regression in derived database views and refresh.
---

# Debug derived database views and refresh

Capture expected and actual behavior for derived database views and refresh. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: refresh produces a coherent snapshot for readers. Include concurrent source writes in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
