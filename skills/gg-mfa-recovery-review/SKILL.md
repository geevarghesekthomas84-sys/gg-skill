---
name: gg-mfa-recovery-review
description: Use for a read-only code review of changes to multi-factor recovery codes and fallback.
---

# Review multi-factor recovery codes and fallback

Establish the diff base and trace changed code for multi-factor recovery codes and fallback through callers and tests. Look for a concrete input or state that violates this invariant: one recovery code cannot be redeemed twice. Verify that existing guards do not already handle it.

Prioritize findings that affect concurrent redemption and lockout. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
