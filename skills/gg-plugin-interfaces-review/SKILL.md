---
name: gg-plugin-interfaces-review
description: Use for a read-only code review of changes to extensible module interfaces.
---

# Review extensible module interfaces

Establish the diff base and trace changed code for extensible module interfaces through callers and tests. Look for a concrete input or state that violates this invariant: untrusted plugins receive only declared capabilities. Verify that existing guards do not already handle it.

Prioritize findings that affect unsupported hook and denied capability. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
