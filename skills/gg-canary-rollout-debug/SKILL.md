---
name: gg-canary-rollout-debug
description: Use when diagnosing an error or regression in progressive deployment to small cohorts.
---

# Debug progressive deployment to small cohorts

Capture expected and actual behavior for progressive deployment to small cohorts. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: rollback triggers before widespread user impact. Include bad canary and healthy baseline in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
