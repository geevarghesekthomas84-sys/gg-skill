---
name: gg-rate-limits-debug
description: Use when diagnosing an error or regression in per-identity request limits.
---

# Debug per-identity request limits

Capture expected and actual behavior for per-identity request limits. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: one client cannot consume another client's budget. Include burst reset and concurrent callers in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
