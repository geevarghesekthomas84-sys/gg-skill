---
name: gg-contract-tests-review
description: Use for a read-only code review of changes to consumer and provider contracts.
---

# Review consumer and provider contracts

Establish the diff base and trace changed code for consumer and provider contracts through callers and tests. Look for a concrete input or state that violates this invariant: both sides agree on required fields and error behavior. Verify that existing guards do not already handle it.

Prioritize findings that affect old and new schema fixtures. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
