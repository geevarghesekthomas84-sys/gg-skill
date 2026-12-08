---
name: gg-release-automation-debug
description: Use when diagnosing an error or regression in versioned release preparation.
---

# Debug versioned release preparation

Capture expected and actual behavior for versioned release preparation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: published artifact matches the reviewed commit and version. Include artifact checksum and tag in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
