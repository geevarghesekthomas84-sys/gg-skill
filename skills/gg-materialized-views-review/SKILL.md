---
name: gg-materialized-views-review
description: Use for a read-only code review of changes to derived database views and refresh.
---

# Review derived database views and refresh

Establish the diff base and trace changed code for derived database views and refresh through callers and tests. Look for a concrete input or state that violates this invariant: refresh produces a coherent snapshot for readers. Verify that existing guards do not already handle it.

Prioritize findings that affect concurrent source writes. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
