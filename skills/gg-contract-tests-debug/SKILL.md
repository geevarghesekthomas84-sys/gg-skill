---
name: gg-contract-tests-debug
description: Use when diagnosing an error or regression in consumer and provider contracts.
---

# Debug consumer and provider contracts

Capture expected and actual behavior for consumer and provider contracts. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: both sides agree on required fields and error behavior. Include old and new schema fixtures in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
