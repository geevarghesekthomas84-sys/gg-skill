---
name: gg-log-redaction-debug
description: Use when diagnosing an error or regression in removal of secrets from telemetry.
---

# Debug removal of secrets from telemetry

Capture expected and actual behavior for removal of secrets from telemetry. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: structured logs never serialize configured secret fields. Include nested payload and exception in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
