---
name: gg-webhooks-debug
description: Use when diagnosing an error or regression in incoming webhook processing.
---

# Debug incoming webhook processing

Capture expected and actual behavior for incoming webhook processing. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: unverified or duplicate deliveries do not mutate state. Include bad signature and duplicate delivery in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
