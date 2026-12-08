---
name: gg-input-sanitization-review
description: Use for a read-only code review of changes to untrusted rich text and HTML rendering.
---

# Review untrusted rich text and HTML rendering

Establish the diff base and trace changed code for untrusted rich text and HTML rendering through callers and tests. Look for a concrete input or state that violates this invariant: sanitized content cannot execute active markup. Verify that existing guards do not already handle it.

Prioritize findings that affect encoded payload and allowed formatting. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
