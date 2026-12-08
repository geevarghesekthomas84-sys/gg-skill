---
name: gg-evaluation-datasets-debug
description: Use when diagnosing an error or regression in versioned datasets for agent evaluation.
---

# Debug versioned datasets for agent evaluation

Capture expected and actual behavior for versioned datasets for agent evaluation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: evaluation examples remain reproducible and uncontaminated. Include seed replay and held-out case in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
