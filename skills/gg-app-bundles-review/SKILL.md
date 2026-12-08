---
name: gg-app-bundles-review
description: Use for a read-only code review of changes to mobile package size and delivery.
---

# Review mobile package size and delivery

Establish the diff base and trace changed code for mobile package size and delivery through callers and tests. Look for a concrete input or state that violates this invariant: optional assets do not block first-use flow. Verify that existing guards do not already handle it.

Prioritize findings that affect fresh install and on-demand asset failure. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
