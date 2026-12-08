---
name: gg-certificate-renewal-review
description: Use for a read-only code review of changes to TLS certificate expiry and replacement.
---

# Review TLS certificate expiry and replacement

Establish the diff base and trace changed code for TLS certificate expiry and replacement through callers and tests. Look for a concrete input or state that violates this invariant: certificate rotation completes before expiry. Verify that existing guards do not already handle it.

Prioritize findings that affect renewal failure and chain validation. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
