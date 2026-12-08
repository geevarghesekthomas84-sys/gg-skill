---
name: gg-event-contracts-review
description: Use for a read-only code review of changes to domain event schemas and consumers.
---

# Review domain event schemas and consumers

Establish the diff base and trace changed code for domain event schemas and consumers through callers and tests. Look for a concrete input or state that violates this invariant: old consumers tolerate additive event changes. Verify that existing guards do not already handle it.

Prioritize findings that affect replay old and new payloads. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
