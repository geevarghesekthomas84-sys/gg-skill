---
name: gg-incident-response-review
description: Use for a read-only code review of changes to incident triage and mitigation.
---

# Review incident triage and mitigation

Establish the diff base and trace changed code for incident triage and mitigation through callers and tests. Look for a concrete input or state that violates this invariant: mitigation is reversible and preserves evidence. Verify that existing guards do not already handle it.

Prioritize findings that affect rollback and recovery drill. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
