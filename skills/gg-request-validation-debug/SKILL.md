---
name: gg-request-validation-debug
description: Use when diagnosing an error or regression in HTTP request parsing and schema validation.
---

# Debug HTTP request parsing and schema validation

Capture expected and actual behavior for HTTP request parsing and schema validation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: malformed input fails before domain mutation. Include missing wrong-type and extra fields in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
