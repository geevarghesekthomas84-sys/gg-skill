---
name: gg-virtualized-lists-debug
description: Use when diagnosing an error or regression in long list rendering and scroll restoration.
---

# Debug long list rendering and scroll restoration

Capture expected and actual behavior for long list rendering and scroll restoration. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: virtualization keeps the focused item reachable. Include keyboard navigation and variable row heights in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
