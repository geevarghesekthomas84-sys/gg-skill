---
name: gg-multi-agent-handoffs-review
description: Use for a read-only code review of changes to transfer of work between specialized agents.
---

# Review transfer of work between specialized agents

Establish the diff base and trace changed code for transfer of work between specialized agents through callers and tests. Look for a concrete input or state that violates this invariant: handoffs preserve task constraints and evidence. Verify that existing guards do not already handle it.

Prioritize findings that affect partial result and conflicting conclusion. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
