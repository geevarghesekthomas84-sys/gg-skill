---
name: gg-keyboard-navigation-debug
description: Use when diagnosing an error or regression in keyboard navigation across interactive controls.
---

# Debug keyboard navigation across interactive controls

Capture expected and actual behavior for keyboard navigation across interactive controls. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: focus order follows the visible task flow. Include Tab and Shift+Tab paths in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
