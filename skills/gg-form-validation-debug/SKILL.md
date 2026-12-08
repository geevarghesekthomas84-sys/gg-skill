---
name: gg-form-validation-debug
description: Use when diagnosing an error or regression in client-side form validation and server error display.
---

# Debug client-side form validation and server error display

Capture expected and actual behavior for client-side form validation and server error display. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: never discard entered values after validation fails. Include invalid and valid submissions in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
