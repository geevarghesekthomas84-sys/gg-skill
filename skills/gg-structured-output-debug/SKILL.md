---
name: gg-structured-output-debug
description: Use when diagnosing an error or regression in model responses constrained to a schema.
---

# Debug model responses constrained to a schema

Capture expected and actual behavior for model responses constrained to a schema. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: invalid output cannot cross the application boundary. Include truncated JSON and extra fields in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
