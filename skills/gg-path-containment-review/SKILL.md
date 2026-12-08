---
name: gg-path-containment-review
description: Use for a read-only code review of changes to filesystem operations from user paths.
---

# Review filesystem operations from user paths

Establish the diff base and trace changed code for filesystem operations from user paths through callers and tests. Look for a concrete input or state that violates this invariant: resolved paths remain under the authorized root. Verify that existing guards do not already handle it.

Prioritize findings that affect traversal symlink and normal path. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
