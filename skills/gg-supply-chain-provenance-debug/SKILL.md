---
name: gg-supply-chain-provenance-debug
description: Use when diagnosing an error or regression in artifact origin and build attestations.
---

# Debug artifact origin and build attestations

Capture expected and actual behavior for artifact origin and build attestations. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: published artifact traces to the reviewed source commit. Include mismatched digest and unsigned artifact in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
