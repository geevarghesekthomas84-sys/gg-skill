---
name: gg-localization-review
description: Use for a read-only code review of changes to locale-aware text and formatting.
---

# Review locale-aware text and formatting

Establish the diff base and trace changed code for locale-aware text and formatting through callers and tests. Look for a concrete input or state that violates this invariant: translated content does not truncate essential controls. Verify that existing guards do not already handle it.

Prioritize findings that affect long strings and right-to-left layout. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
