---
name: gg-hallucination-checks-debug
description: Use when diagnosing an error or regression in verification of generated factual claims.
---

# Debug verification of generated factual claims

Capture expected and actual behavior for verification of generated factual claims. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: unsupported claims are flagged before publication. Include missing citation and contradicted source in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
