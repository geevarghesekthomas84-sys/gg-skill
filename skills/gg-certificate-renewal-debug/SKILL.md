---
name: gg-certificate-renewal-debug
description: Use when diagnosing an error or regression in TLS certificate expiry and replacement.
---

# Debug TLS certificate expiry and replacement

Capture expected and actual behavior for TLS certificate expiry and replacement. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: certificate rotation completes before expiry. Include renewal failure and chain validation in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
