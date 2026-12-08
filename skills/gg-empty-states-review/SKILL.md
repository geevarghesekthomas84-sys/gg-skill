---
name: gg-empty-states-review
description: Use for a read-only code review of changes to useful empty search and collection screens.
---

# Review useful empty search and collection screens

Establish the diff base and trace changed code for useful empty search and collection screens through callers and tests. Look for a concrete input or state that violates this invariant: an empty result never masquerades as a loading failure. Verify that existing guards do not already handle it.

Prioritize findings that affect zero results and cleared filters. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
