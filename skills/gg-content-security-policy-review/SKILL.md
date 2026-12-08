---
name: gg-content-security-policy-review
description: Use for a read-only code review of changes to browser script policy.
---

# Review browser script policy

Establish the diff base and trace changed code for browser script policy through callers and tests. Look for a concrete input or state that violates this invariant: untrusted markup cannot introduce executable script. Verify that existing guards do not already handle it.

Prioritize findings that affect inline script and allowed assets. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
