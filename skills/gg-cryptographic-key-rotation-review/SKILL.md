---
name: gg-cryptographic-key-rotation-review
description: Use for a read-only code review of changes to operational rotation of signing and encryption keys.
---

# Review operational rotation of signing and encryption keys

Establish the diff base and trace changed code for operational rotation of signing and encryption keys through callers and tests. Look for a concrete input or state that violates this invariant: old data remains verifiable during the intended overlap. Verify that existing guards do not already handle it.

Prioritize findings that affect new key and retired key. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
