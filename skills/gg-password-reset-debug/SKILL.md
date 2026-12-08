---
name: gg-password-reset-debug
description: Use when diagnosing an error or regression in account recovery token flow.
---

# Debug account recovery token flow

Capture expected and actual behavior for account recovery token flow. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: reset tokens are single-use and expire. Include consumed token and account enumeration in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
