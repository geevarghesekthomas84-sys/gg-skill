---
name: gg-mutation-testing-debug
description: Use when diagnosing an error or regression in verification that assertions catch regressions.
---

# Debug verification that assertions catch regressions

Capture expected and actual behavior for verification that assertions catch regressions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: surviving mutations are inspected before claiming coverage. Include changed branch and surviving mutant in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
