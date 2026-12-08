---
name: gg-blob-lifecycle-debug
description: Use when diagnosing an error or regression in object storage references and cleanup.
---

# Debug object storage references and cleanup

Capture expected and actual behavior for object storage references and cleanup. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: cleanup never deletes a blob still referenced by a record. Include concurrent detach and retry in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
