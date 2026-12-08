---
name: gg-ci-pipelines-review
description: Use for a read-only code review of changes to continuous integration gates.
---

# Review continuous integration gates

Establish the diff base and trace changed code for continuous integration gates through callers and tests. Look for a concrete input or state that violates this invariant: failed required checks block the merge path. Verify that existing guards do not already handle it.

Prioritize findings that affect failing test and passing rerun. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
