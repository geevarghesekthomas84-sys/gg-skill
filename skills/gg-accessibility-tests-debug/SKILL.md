---
name: gg-accessibility-tests-debug
description: Use when diagnosing an error or regression in automated and manual accessibility checks.
---

# Debug automated and manual accessibility checks

Capture expected and actual behavior for automated and manual accessibility checks. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: automation does not replace keyboard and screen reader review. Include focus and accessible name checks in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
