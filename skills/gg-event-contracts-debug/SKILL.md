---
name: gg-event-contracts-debug
description: Use when diagnosing an error or regression in domain event schemas and consumers.
---

# Debug domain event schemas and consumers

Capture expected and actual behavior for domain event schemas and consumers. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: old consumers tolerate additive event changes. Include replay old and new payloads in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
