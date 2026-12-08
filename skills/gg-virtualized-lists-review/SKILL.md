---
name: gg-virtualized-lists-review
description: Use for a read-only code review of changes to long list rendering and scroll restoration.
---

# Review long list rendering and scroll restoration

Establish the diff base and trace changed code for long list rendering and scroll restoration through callers and tests. Look for a concrete input or state that violates this invariant: virtualization keeps the focused item reachable. Verify that existing guards do not already handle it.

Prioritize findings that affect keyboard navigation and variable row heights. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
