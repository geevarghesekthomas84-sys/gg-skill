---
name: gg-dependency-review-debug
description: Use when diagnosing an error or regression in third-party dependency updates.
---

# Debug third-party dependency updates

Capture expected and actual behavior for third-party dependency updates. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: upgrades preserve behavior and use verified advisories. Include lockfile diff and focused tests in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
