---
name: gg-soft-deletion-review
description: Use for a read-only code review of changes to logical deletion and restoration.
---

# Review logical deletion and restoration

Establish the diff base and trace changed code for logical deletion and restoration through callers and tests. Look for a concrete input or state that violates this invariant: deleted records stay excluded from ordinary reads. Verify that existing guards do not already handle it.

Prioritize findings that affect restore and unique-key reuse. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
