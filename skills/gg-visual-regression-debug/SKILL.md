---
name: gg-visual-regression-debug
description: Use when diagnosing an error or regression in visual changes across viewports.
---

# Debug visual changes across viewports

Capture expected and actual behavior for visual changes across viewports. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: intentional appearance changes are reviewed before baseline updates. Include mobile desktop and dark mode in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
