---
name: gg-unit-boundaries-review
description: Use for a read-only code review of changes to pure business logic tests.
---

# Review pure business logic tests

Establish the diff base and trace changed code for pure business logic tests through callers and tests. Look for a concrete input or state that violates this invariant: tests assert public results rather than internal call order. Verify that existing guards do not already handle it.

Prioritize findings that affect boundary and invalid inputs. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
