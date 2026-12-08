---
name: gg-integration-fixtures-debug
description: Use when diagnosing an error or regression in isolated database and service fixtures.
---

# Debug isolated database and service fixtures

Capture expected and actual behavior for isolated database and service fixtures. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: each test starts without state from another test. Include reordered test execution in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
