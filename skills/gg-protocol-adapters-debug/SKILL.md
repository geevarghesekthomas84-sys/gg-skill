---
name: gg-protocol-adapters-debug
description: Use when diagnosing an error or regression in translation between transport and domain models.
---

# Debug translation between transport and domain models

Capture expected and actual behavior for translation between transport and domain models. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: domain rules stay independent of protocol details. Include HTTP and queue inputs in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
