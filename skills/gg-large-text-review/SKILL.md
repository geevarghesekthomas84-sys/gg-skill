---
name: gg-large-text-review
description: Use for a read-only code review of changes to font scaling and dynamic type.
---

# Review font scaling and dynamic type

Establish the diff base and trace changed code for font scaling and dynamic type through callers and tests. Look for a concrete input or state that violates this invariant: essential actions remain reachable at maximum text size. Verify that existing guards do not already handle it.

Prioritize findings that affect large type and landscape. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
