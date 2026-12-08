---
name: gg-ssrf-defense-review
description: Use for a read-only code review of changes to server-side URL fetching.
---

# Review server-side URL fetching

Establish the diff base and trace changed code for server-side URL fetching through callers and tests. Look for a concrete input or state that violates this invariant: untrusted URLs cannot reach private addresses or metadata services. Verify that existing guards do not already handle it.

Prioritize findings that affect redirect and DNS changes. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
