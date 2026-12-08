---
name: gg-bounded-contexts-review
description: Use for a read-only code review of changes to domain ownership and terminology.
---

# Review domain ownership and terminology

Establish the diff base and trace changed code for domain ownership and terminology through callers and tests. Look for a concrete input or state that violates this invariant: one business rule has a clear owning module. Verify that existing guards do not already handle it.

Prioritize findings that affect cross-context workflow and duplicate rule. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
