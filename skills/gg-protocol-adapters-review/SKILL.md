---
name: gg-protocol-adapters-review
description: Use for a read-only code review of changes to translation between transport and domain models.
---

# Review translation between transport and domain models

Establish the diff base and trace changed code for translation between transport and domain models through callers and tests. Look for a concrete input or state that violates this invariant: domain rules stay independent of protocol details. Verify that existing guards do not already handle it.

Prioritize findings that affect HTTP and queue inputs. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
