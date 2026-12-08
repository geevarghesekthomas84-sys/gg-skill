---
name: gg-safety-evaluations-debug
description: Use when diagnosing an error or regression in tests of harmful or out-of-scope model behavior.
---

# Debug tests of harmful or out-of-scope model behavior

Capture expected and actual behavior for tests of harmful or out-of-scope model behavior. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: evaluation records the actual refusal or safe completion. Include adversarial prompt and benign neighbor in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
