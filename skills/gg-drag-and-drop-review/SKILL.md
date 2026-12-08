---
name: gg-drag-and-drop-review
description: Use for a read-only code review of changes to pointer and keyboard reordering.
---

# Review pointer and keyboard reordering

Establish the diff base and trace changed code for pointer and keyboard reordering through callers and tests. Look for a concrete input or state that violates this invariant: reordering remains possible without a pointer. Verify that existing guards do not already handle it.

Prioritize findings that affect keyboard move and canceled drag. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
