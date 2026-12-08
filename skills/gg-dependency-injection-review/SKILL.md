---
name: gg-dependency-injection-review
description: Use for a read-only code review of changes to replaceable external dependencies.
---

# Review replaceable external dependencies

Establish the diff base and trace changed code for replaceable external dependencies through callers and tests. Look for a concrete input or state that violates this invariant: production wiring and test wiring share one contract. Verify that existing guards do not already handle it.

Prioritize findings that affect startup and fake implementation. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
