---
name: gg-retrieval-grounding-debug
description: Use when diagnosing an error or regression in answers based on retrieved evidence.
---

# Debug answers based on retrieved evidence

Capture expected and actual behavior for answers based on retrieved evidence. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: claims distinguish retrieved facts from model inference. Include missing source and conflicting documents in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
