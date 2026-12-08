---
name: gg-app-updates-review
description: Use for a read-only code review of changes to migration across installed app versions.
---

# Review migration across installed app versions

Establish the diff base and trace changed code for migration across installed app versions through callers and tests. Look for a concrete input or state that violates this invariant: older on-device data opens after upgrade. Verify that existing guards do not already handle it.

Prioritize findings that affect version skip and rollback. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
