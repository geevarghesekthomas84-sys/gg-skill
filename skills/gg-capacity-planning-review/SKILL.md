---
name: gg-capacity-planning-review
description: Use for a read-only code review of changes to resource sizing for expected traffic.
---

# Review resource sizing for expected traffic

Establish the diff base and trace changed code for resource sizing for expected traffic through callers and tests. Look for a concrete input or state that violates this invariant: capacity estimates include peak load and failure headroom. Verify that existing guards do not already handle it.

Prioritize findings that affect peak replay and single-node loss. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
