---
name: gg-service-identity-review
description: Use for a read-only code review of changes to machine-to-machine authentication.
---

# Review machine-to-machine authentication

Establish the diff base and trace changed code for machine-to-machine authentication through callers and tests. Look for a concrete input or state that violates this invariant: service credentials are scoped to the intended audience. Verify that existing guards do not already handle it.

Prioritize findings that affect wrong audience and expired token. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
