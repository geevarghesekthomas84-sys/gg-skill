---
name: gg-offline-storage-review
description: Use for a read-only code review of changes to local mobile persistence.
---

# Review local mobile persistence

Establish the diff base and trace changed code for local mobile persistence through callers and tests. Look for a concrete input or state that violates this invariant: queued edits survive restart and sync once. Verify that existing guards do not already handle it.

Prioritize findings that affect airplane mode and reconnect. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
