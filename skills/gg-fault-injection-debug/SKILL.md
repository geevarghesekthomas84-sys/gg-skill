---
name: gg-fault-injection-debug
description: Use when diagnosing an error or regression in controlled dependency failure tests.
---

# Debug controlled dependency failure tests

Capture expected and actual behavior for controlled dependency failure tests. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: failure injection cannot affect unrelated test runs. Include timeout and partial response in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
