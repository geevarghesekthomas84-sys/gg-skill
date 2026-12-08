---
name: gg-screen-reader-review
description: Use for a read-only code review of changes to mobile accessibility semantics.
---

# Review mobile accessibility semantics

Establish the diff base and trace changed code for mobile accessibility semantics through callers and tests. Look for a concrete input or state that violates this invariant: controls expose name role and state. Verify that existing guards do not already handle it.

Prioritize findings that affect platform screen reader traversal. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
