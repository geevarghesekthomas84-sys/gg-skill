---
name: gg-biometric-unlock-review
description: Use for a read-only code review of changes to biometric access to local secrets.
---

# Review biometric access to local secrets

Establish the diff base and trace changed code for biometric access to local secrets through callers and tests. Look for a concrete input or state that violates this invariant: biometric failure never bypasses device authentication. Verify that existing guards do not already handle it.

Prioritize findings that affect changed enrollment and canceled prompt. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
