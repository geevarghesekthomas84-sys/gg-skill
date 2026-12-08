---
name: gg-infrastructure-drift-debug
description: Use when diagnosing an error or regression in deployed infrastructure versus declared state.
---

# Debug deployed infrastructure versus declared state

Capture expected and actual behavior for deployed infrastructure versus declared state. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: unreviewed drift is detected before apply. Include manual change and plan output in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
