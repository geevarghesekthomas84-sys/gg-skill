---
name: gg-background-sync-debug
description: Use when diagnosing an error or regression in mobile synchronization under OS scheduling.
---

# Debug mobile synchronization under OS scheduling

Capture expected and actual behavior for mobile synchronization under OS scheduling. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: interrupted sync resumes without duplicate mutation. Include app kill and reconnect in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
