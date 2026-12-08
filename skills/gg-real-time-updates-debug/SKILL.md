---
name: gg-real-time-updates-debug
description: Use when diagnosing an error or regression in live UI updates from server events.
---

# Debug live UI updates from server events

Capture expected and actual behavior for live UI updates from server events. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: duplicate or stale events cannot regress visible state. Include reconnect and out-of-order events in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
