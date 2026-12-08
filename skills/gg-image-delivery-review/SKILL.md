---
name: gg-image-delivery-review
description: Use for a read-only code review of changes to responsive images and fallbacks.
---

# Review responsive images and fallbacks

Establish the diff base and trace changed code for responsive images and fallbacks through callers and tests. Look for a concrete input or state that violates this invariant: failed media does not hide essential meaning. Verify that existing guards do not already handle it.

Prioritize findings that affect slow image and missing asset. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
