---
name: gg-configuration-drift-review
description: Use for a read-only code review of changes to configuration consistency across environments.
---

# Review configuration consistency across environments

Establish the diff base and trace changed code for configuration consistency across environments through callers and tests. Look for a concrete input or state that violates this invariant: secrets and environment-specific values stay out of shared files. Verify that existing guards do not already handle it.

Prioritize findings that affect diff staging and production. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
