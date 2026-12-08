---
name: gg-cryptographic-key-rotation-debug
description: Use when diagnosing an error or regression in operational rotation of signing and encryption keys.
---

# Debug operational rotation of signing and encryption keys

Capture expected and actual behavior for operational rotation of signing and encryption keys. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: old data remains verifiable during the intended overlap. Include new key and retired key in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
