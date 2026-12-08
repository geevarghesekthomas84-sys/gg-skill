---
name: gg-offline-sync-review
description: Use for a read-only code review of changes to offline edits and reconciliation.
---

# Review offline edits and reconciliation

Establish the diff base and trace changed code for offline edits and reconciliation through callers and tests. Look for a concrete input or state that violates this invariant: conflicts preserve user intent and are visible. Verify that existing guards do not already handle it.

Prioritize findings that affect concurrent offline edits. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
