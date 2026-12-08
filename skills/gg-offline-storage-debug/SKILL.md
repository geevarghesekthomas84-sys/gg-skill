---
name: gg-offline-storage-debug
description: Use when diagnosing an error or regression in local mobile persistence.
---

# Debug local mobile persistence

Capture expected and actual behavior for local mobile persistence. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: queued edits survive restart and sync once. Include airplane mode and reconnect in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
