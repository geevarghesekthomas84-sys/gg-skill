---
name: gg-log-retention-review
description: Use for a read-only code review of changes to operational log storage lifecycle.
---

# Review operational log storage lifecycle

Establish the diff base and trace changed code for operational log storage lifecycle through callers and tests. Look for a concrete input or state that violates this invariant: retention removes expired logs without deleting active evidence. Verify that existing guards do not already handle it.

Prioritize findings that affect expiry boundary and incident hold. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
