---
name: gg-biometric-unlock-debug
description: Use when diagnosing an error or regression in biometric access to local secrets.
---

# Debug biometric access to local secrets

Capture expected and actual behavior for biometric access to local secrets. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: biometric failure never bypasses device authentication. Include changed enrollment and canceled prompt in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
