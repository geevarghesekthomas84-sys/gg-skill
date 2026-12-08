---
name: gg-release-automation-review
description: Use for a read-only code review of changes to versioned release preparation.
---

# Review versioned release preparation

Establish the diff base and trace changed code for versioned release preparation through callers and tests. Look for a concrete input or state that violates this invariant: published artifact matches the reviewed commit and version. Verify that existing guards do not already handle it.

Prioritize findings that affect artifact checksum and tag. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
