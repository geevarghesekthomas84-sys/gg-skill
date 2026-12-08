---
name: gg-crash-recovery-review
description: Use for a read-only code review of changes to recovery after application crashes.
---

# Review recovery after application crashes

Establish the diff base and trace changed code for recovery after application crashes through callers and tests. Look for a concrete input or state that violates this invariant: incomplete writes do not become accepted records. Verify that existing guards do not already handle it.

Prioritize findings that affect kill during save. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
