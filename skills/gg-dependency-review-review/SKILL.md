---
name: gg-dependency-review-review
description: Use for a read-only code review of changes to third-party dependency updates.
---

# Review third-party dependency updates

Establish the diff base and trace changed code for third-party dependency updates through callers and tests. Look for a concrete input or state that violates this invariant: upgrades preserve behavior and use verified advisories. Verify that existing guards do not already handle it.

Prioritize findings that affect lockfile diff and focused tests. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
