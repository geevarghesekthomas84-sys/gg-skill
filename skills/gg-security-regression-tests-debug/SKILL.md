---
name: gg-security-regression-tests-debug
description: Use when diagnosing an error or regression in tests for fixed authorization defects.
---

# Debug tests for fixed authorization defects

Capture expected and actual behavior for tests for fixed authorization defects. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: a test proves the previous exploit no longer works. Include cross-identity request and permitted request in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
