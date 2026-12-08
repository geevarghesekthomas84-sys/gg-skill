---
name: gg-mobile-device-matrix-debug
description: Use when diagnosing an error or regression in tests across device capabilities.
---

# Debug tests across device capabilities

Capture expected and actual behavior for tests across device capabilities. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: critical flows work on the minimum supported device. Include low memory and denied permission in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
