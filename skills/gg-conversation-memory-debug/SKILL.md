---
name: gg-conversation-memory-debug
description: Use when diagnosing an error or regression in retention of long-running agent context.
---

# Debug retention of long-running agent context

Capture expected and actual behavior for retention of long-running agent context. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: stored memory can be corrected or removed. Include stale preference and deletion request in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
