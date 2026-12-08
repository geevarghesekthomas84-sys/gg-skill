---
name: gg-property-tests-review
description: Use for a read-only code review of changes to generated invariant checks.
---

# Review generated invariant checks

Establish the diff base and trace changed code for generated invariant checks through callers and tests. Look for a concrete input or state that violates this invariant: generators include boundary and shrinking cases. Verify that existing guards do not already handle it.

Prioritize findings that affect seed replay of a failure. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
