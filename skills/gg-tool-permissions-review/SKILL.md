---
name: gg-tool-permissions-review
description: Use for a read-only code review of changes to approval boundaries for agent actions.
---

# Review approval boundaries for agent actions

Establish the diff base and trace changed code for approval boundaries for agent actions through callers and tests. Look for a concrete input or state that violates this invariant: tool calls execute only within granted scope. Verify that existing guards do not already handle it.

Prioritize findings that affect read-only task and denied write. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
