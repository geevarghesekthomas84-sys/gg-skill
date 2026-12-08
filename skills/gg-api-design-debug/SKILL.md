---
name: gg-api-design-debug
description: Use when diagnosing an error or regression in public interface design.
---

# Debug public interface design

Capture expected and actual behavior for public interface design. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: callers can handle errors without parsing message text. Include consumer examples and error cases in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
