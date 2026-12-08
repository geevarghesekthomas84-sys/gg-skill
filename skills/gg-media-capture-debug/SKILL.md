---
name: gg-media-capture-debug
description: Use when diagnosing an error or regression in camera and microphone capture workflows.
---

# Debug camera and microphone capture workflows

Capture expected and actual behavior for camera and microphone capture workflows. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: denied capture permissions leave a usable alternative. Include permission denial and interrupted capture in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
