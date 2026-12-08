---
name: gg-blob-lifecycle-review
description: Use for a read-only code review of changes to object storage references and cleanup.
---

# Review object storage references and cleanup

Establish the diff base and trace changed code for object storage references and cleanup through callers and tests. Look for a concrete input or state that violates this invariant: cleanup never deletes a blob still referenced by a record. Verify that existing guards do not already handle it.

Prioritize findings that affect concurrent detach and retry. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
