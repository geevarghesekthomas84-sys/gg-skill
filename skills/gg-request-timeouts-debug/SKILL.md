---
name: gg-request-timeouts-debug
description: Use when diagnosing an error or regression in server and upstream request deadlines.
---

# Debug server and upstream request deadlines

Capture expected and actual behavior for server and upstream request deadlines. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: timed-out work does not keep mutating state unnoticed. Include upstream hang and client disconnect in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
