---
name: gg-authentication-debug
description: Use when diagnosing an error or regression in session establishment and renewal.
---

# Debug session establishment and renewal

Capture expected and actual behavior for session establishment and renewal. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: expired or revoked credentials cannot create a valid session. Include expiry logout and replay in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
