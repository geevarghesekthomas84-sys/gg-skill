---
name: gg-multi-agent-handoffs-debug
description: Use when diagnosing an error or regression in transfer of work between specialized agents.
---

# Debug transfer of work between specialized agents

Capture expected and actual behavior for transfer of work between specialized agents. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: handoffs preserve task constraints and evidence. Include partial result and conflicting conclusion in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
