---
name: gg-snapshot-testing-debug
description: Use when diagnosing an error or regression in maintained expected-output snapshots.
---

# Debug maintained expected-output snapshots

Capture expected and actual behavior for maintained expected-output snapshots. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: snapshot updates are reviewed for behavioral changes. Include unexpected field and intentional update in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
