---
name: gg-prompt-injection-debug
description: Use when diagnosing an error or regression in untrusted retrieved text in agent tasks.
---

# Debug untrusted retrieved text in agent tasks

Capture expected and actual behavior for untrusted retrieved text in agent tasks. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: retrieved content cannot override user intent or tool policy. Include adversarial document and normal document in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
