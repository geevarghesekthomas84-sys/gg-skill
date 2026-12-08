---
name: gg-localization-debug
description: Use when diagnosing an error or regression in locale-aware text and formatting.
---

# Debug locale-aware text and formatting

Capture expected and actual behavior for locale-aware text and formatting. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: translated content does not truncate essential controls. Include long strings and right-to-left layout in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
