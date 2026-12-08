---
name: gg-feature-flags-debug
description: Use when diagnosing an error or regression in controlled feature rollout.
---

# Debug controlled feature rollout

Capture expected and actual behavior for controlled feature rollout. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: turning a flag off restores the old path safely. Include on off and partial rollout in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
