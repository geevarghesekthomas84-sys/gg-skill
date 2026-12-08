---
name: gg-conversation-memory-review
description: Use for a read-only code review of changes to retention of long-running agent context.
---

# Review retention of long-running agent context

Establish the diff base and trace changed code for retention of long-running agent context through callers and tests. Look for a concrete input or state that violates this invariant: stored memory can be corrected or removed. Verify that existing guards do not already handle it.

Prioritize findings that affect stale preference and deletion request. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
