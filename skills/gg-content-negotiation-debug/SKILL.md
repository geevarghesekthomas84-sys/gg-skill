---
name: gg-content-negotiation-debug
description: Use when diagnosing an error or regression in request and response media types.
---

# Debug request and response media types

Capture expected and actual behavior for request and response media types. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: unsupported representations fail with a stable contract. Include missing Accept and wrong Content-Type in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
