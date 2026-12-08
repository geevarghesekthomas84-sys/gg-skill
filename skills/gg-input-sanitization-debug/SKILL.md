---
name: gg-input-sanitization-debug
description: Use when diagnosing an error or regression in untrusted rich text and HTML rendering.
---

# Debug untrusted rich text and HTML rendering

Capture expected and actual behavior for untrusted rich text and HTML rendering. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: sanitized content cannot execute active markup. Include encoded payload and allowed formatting in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
