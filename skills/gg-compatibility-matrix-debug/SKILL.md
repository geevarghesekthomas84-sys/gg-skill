---
name: gg-compatibility-matrix-debug
description: Use when diagnosing an error or regression in tests across supported runtimes and clients.
---

# Debug tests across supported runtimes and clients

Capture expected and actual behavior for tests across supported runtimes and clients. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: declared support has a passing representative check. Include old client and latest runtime in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
