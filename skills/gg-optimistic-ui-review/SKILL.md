---
name: gg-optimistic-ui-review
description: Use for a read-only code review of changes to immediate UI updates before server confirmation.
---

# Review immediate UI updates before server confirmation

Establish the diff base and trace changed code for immediate UI updates before server confirmation through callers and tests. Look for a concrete input or state that violates this invariant: a failed mutation restores the correct prior state. Verify that existing guards do not already handle it.

Prioritize findings that affect concurrent edits and rejected response. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
