---
name: gg-unique-constraints-review
description: Use for a read-only code review of changes to database uniqueness for business keys.
---

# Review database uniqueness for business keys

Establish the diff base and trace changed code for database uniqueness for business keys through callers and tests. Look for a concrete input or state that violates this invariant: concurrent writers cannot create duplicate logical records. Verify that existing guards do not already handle it.

Prioritize findings that affect parallel create attempts. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
