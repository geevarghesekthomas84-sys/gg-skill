---
name: gg-responsive-layout-debug
description: Use when diagnosing an error or regression in layouts across narrow and wide viewports.
---

# Debug layouts across narrow and wide viewports

Capture expected and actual behavior for layouts across narrow and wide viewports. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: content remains usable without horizontal overflow. Include phone tablet and desktop widths in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
