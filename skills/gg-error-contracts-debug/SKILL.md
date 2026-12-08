---
name: gg-error-contracts-debug
description: Use when diagnosing an error or regression in structured API errors.
---

# Debug structured API errors

Capture expected and actual behavior for structured API errors. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: private stack traces never reach clients. Include validation and internal failures in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
