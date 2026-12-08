---
name: gg-queue-workers-debug
description: Use when diagnosing an error or regression in background worker processing.
---

# Debug background worker processing

Capture expected and actual behavior for background worker processing. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: crashes do not lose work or produce duplicate external effects. Include retry and worker interruption in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
