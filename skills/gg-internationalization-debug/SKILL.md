---
name: gg-internationalization-debug
description: Use when diagnosing an error or regression in translated interface strings and plural rules.
---

# Debug translated interface strings and plural rules

Capture expected and actual behavior for translated interface strings and plural rules. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: missing translations never hide required actions. Include plural counts and fallback locale in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
