---
name: gg-data-contracts-review
description: Use for a read-only code review of changes to shared schemas between producers and consumers.
---

# Review shared schemas between producers and consumers

Establish the diff base and trace changed code for shared schemas between producers and consumers through callers and tests. Look for a concrete input or state that violates this invariant: breaking field changes are detected before deployment. Verify that existing guards do not already handle it.

Prioritize findings that affect old consumer and missing field. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
