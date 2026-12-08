---
name: gg-time-dependent-tests-debug
description: Use when diagnosing an error or regression in deterministic tests of clocks and schedules.
---

# Debug deterministic tests of clocks and schedules

Capture expected and actual behavior for deterministic tests of clocks and schedules. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: test results do not depend on wall-clock timing. Include DST boundary and delayed callback in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
