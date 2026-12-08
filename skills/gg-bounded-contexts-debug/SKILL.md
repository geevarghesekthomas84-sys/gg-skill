---
name: gg-bounded-contexts-debug
description: Use when diagnosing an error or regression in domain ownership and terminology.
---

# Debug domain ownership and terminology

Capture expected and actual behavior for domain ownership and terminology. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: one business rule has a clear owning module. Include cross-context workflow and duplicate rule in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
