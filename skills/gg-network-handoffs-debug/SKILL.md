---
name: gg-network-handoffs-debug
description: Use when diagnosing an error or regression in connectivity changes between networks.
---

# Debug connectivity changes between networks

Capture expected and actual behavior for connectivity changes between networks. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: in-flight writes are resolved before retry. Include Wi-Fi to cellular transition in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
