---
name: gg-backup-restore-review
description: Use for a read-only code review of changes to recoverable database backups.
---

# Review recoverable database backups

Establish the diff base and trace changed code for recoverable database backups through callers and tests. Look for a concrete input or state that violates this invariant: a backup is usable only after a restore succeeds. Verify that existing guards do not already handle it.

Prioritize findings that affect restore into disposable database. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
