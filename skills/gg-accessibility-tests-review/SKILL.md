---
name: gg-accessibility-tests-review
description: Use for a read-only code review of changes to automated and manual accessibility checks.
---

# Review automated and manual accessibility checks

Establish the diff base and trace changed code for automated and manual accessibility checks through callers and tests. Look for a concrete input or state that violates this invariant: automation does not replace keyboard and screen reader review. Verify that existing guards do not already handle it.

Prioritize findings that affect focus and accessible name checks. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
