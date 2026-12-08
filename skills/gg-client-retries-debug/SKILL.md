---
name: gg-client-retries-debug
description: Use when diagnosing an error or regression in outbound API retries and backoff.
---

# Debug outbound API retries and backoff

Capture expected and actual behavior for outbound API retries and backoff. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: retries occur only for operations safe to repeat. Include rate limit and non-idempotent write in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
