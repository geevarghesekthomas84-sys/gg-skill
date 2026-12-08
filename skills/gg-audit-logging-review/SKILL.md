---
name: gg-audit-logging-review
description: Use for a read-only code review of changes to security event records.
---

# Review security event records

Establish the diff base and trace changed code for security event records through callers and tests. Look for a concrete input or state that violates this invariant: events identify action and actor without storing secrets. Verify that existing guards do not already handle it.

Prioritize findings that affect failed login and permission denial. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
