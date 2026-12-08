---
name: gg-deep-links-review
description: Use for a read-only code review of changes to mobile deep-link routing.
---

# Review mobile deep-link routing

Establish the diff base and trace changed code for mobile deep-link routing through callers and tests. Look for a concrete input or state that violates this invariant: invalid links fail safely without opening privileged screens. Verify that existing guards do not already handle it.

Prioritize findings that affect cold and warm launch. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
