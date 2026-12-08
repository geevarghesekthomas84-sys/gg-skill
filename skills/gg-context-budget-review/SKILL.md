---
name: gg-context-budget-review
description: Use for a read-only code review of changes to selection of relevant context for a task.
---

# Review selection of relevant context for a task

Establish the diff base and trace changed code for selection of relevant context for a task through callers and tests. Look for a concrete input or state that violates this invariant: critical instructions and evidence survive truncation. Verify that existing guards do not already handle it.

Prioritize findings that affect long history and large attachment. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
