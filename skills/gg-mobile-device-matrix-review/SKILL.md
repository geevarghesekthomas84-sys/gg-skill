---
name: gg-mobile-device-matrix-review
description: Use for a read-only code review of changes to tests across device capabilities.
---

# Review tests across device capabilities

Establish the diff base and trace changed code for tests across device capabilities through callers and tests. Look for a concrete input or state that violates this invariant: critical flows work on the minimum supported device. Verify that existing guards do not already handle it.

Prioritize findings that affect low memory and denied permission. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
