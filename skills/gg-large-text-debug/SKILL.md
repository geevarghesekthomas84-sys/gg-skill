---
name: gg-large-text-debug
description: Use when diagnosing an error or regression in font scaling and dynamic type.
---

# Debug font scaling and dynamic type

Capture expected and actual behavior for font scaling and dynamic type. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: essential actions remain reachable at maximum text size. Include large type and landscape in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
