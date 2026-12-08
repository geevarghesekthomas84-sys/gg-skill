---
name: gg-service-identity-debug
description: Use when diagnosing an error or regression in machine-to-machine authentication.
---

# Debug machine-to-machine authentication

Capture expected and actual behavior for machine-to-machine authentication. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: service credentials are scoped to the intended audience. Include wrong audience and expired token in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
