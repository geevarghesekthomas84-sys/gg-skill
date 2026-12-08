---
name: gg-graphql-resolvers-review
description: Use for a read-only code review of changes to GraphQL field resolution and permissions.
---

# Review GraphQL field resolution and permissions

Establish the diff base and trace changed code for GraphQL field resolution and permissions through callers and tests. Look for a concrete input or state that violates this invariant: nested fields enforce the same object access rules. Verify that existing guards do not already handle it.

Prioritize findings that affect nested unauthorized field and batching. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
