---
name: gg-date-inputs-debug
description: Use when diagnosing an error or regression in date and time entry across locales.
---

# Debug date and time entry across locales

Capture expected and actual behavior for date and time entry across locales. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: stored instants and displayed local times remain distinguishable. Include DST boundary and invalid date in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
