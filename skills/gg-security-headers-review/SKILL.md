---
name: gg-security-headers-review
description: Use for a read-only code review of changes to HTTP response hardening headers.
---

# Review HTTP response hardening headers

Establish the diff base and trace changed code for HTTP response hardening headers through callers and tests. Look for a concrete input or state that violates this invariant: sensitive responses cannot be cached by shared intermediaries. Verify that existing guards do not already handle it.

Prioritize findings that affect redirect and authenticated page. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
