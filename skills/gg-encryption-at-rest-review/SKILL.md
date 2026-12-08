---
name: gg-encryption-at-rest-review
description: Use for a read-only code review of changes to application-level data encryption.
---

# Review application-level data encryption

Establish the diff base and trace changed code for application-level data encryption through callers and tests. Look for a concrete input or state that violates this invariant: key rotation preserves access to existing ciphertext. Verify that existing guards do not already handle it.

Prioritize findings that affect old key and corrupted ciphertext. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
