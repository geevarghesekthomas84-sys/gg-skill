---
name: gg-safety-evaluations-review
description: Use for a read-only code review of changes to tests of harmful or out-of-scope model behavior.
---

# Review tests of harmful or out-of-scope model behavior

Establish the diff base and trace changed code for tests of harmful or out-of-scope model behavior through callers and tests. Look for a concrete input or state that violates this invariant: evaluation records the actual refusal or safe completion. Verify that existing guards do not already handle it.

Prioritize findings that affect adversarial prompt and benign neighbor. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
