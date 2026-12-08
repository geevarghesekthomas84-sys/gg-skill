---
name: gg-mfa-recovery-debug
description: Use when diagnosing an error or regression in multi-factor recovery codes and fallback.
---

# Debug multi-factor recovery codes and fallback

Capture expected and actual behavior for multi-factor recovery codes and fallback. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: one recovery code cannot be redeemed twice. Include concurrent redemption and lockout in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
