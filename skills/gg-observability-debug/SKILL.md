---
name: gg-observability-debug
description: Use when diagnosing an error or regression in logs metrics and traces for a service.
---

# Debug logs metrics and traces for a service

Capture expected and actual behavior for logs metrics and traces for a service. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: a request can be followed without exposing private data. Include trace across a failure in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
