---
name: gg-theme-switching-debug
description: Use when diagnosing an error or regression in light dark and high-contrast themes.
---

# Debug light dark and high-contrast themes

Capture expected and actual behavior for light dark and high-contrast themes. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: stored theme choice does not cause unreadable content. Include first paint and system preference change in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
