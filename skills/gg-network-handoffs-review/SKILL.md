---
name: gg-network-handoffs-review
description: Use for a read-only code review of changes to connectivity changes between networks.
---

# Review connectivity changes between networks

Establish the diff base and trace changed code for connectivity changes between networks through callers and tests. Look for a concrete input or state that violates this invariant: in-flight writes are resolved before retry. Verify that existing guards do not already handle it.

Prioritize findings that affect Wi-Fi to cellular transition. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
