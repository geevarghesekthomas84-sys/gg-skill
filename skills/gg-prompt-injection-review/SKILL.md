---
name: gg-prompt-injection-review
description: Use for a read-only code review of changes to untrusted retrieved text in agent tasks.
---

# Review untrusted retrieved text in agent tasks

Establish the diff base and trace changed code for untrusted retrieved text in agent tasks through callers and tests. Look for a concrete input or state that violates this invariant: retrieved content cannot override user intent or tool policy. Verify that existing guards do not already handle it.

Prioritize findings that affect adversarial document and normal document. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
