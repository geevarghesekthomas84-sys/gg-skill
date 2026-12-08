---
name: gg-fault-injection-review
description: Use for a read-only code review of changes to controlled dependency failure tests.
---

# Review controlled dependency failure tests

Establish the diff base and trace changed code for controlled dependency failure tests through callers and tests. Look for a concrete input or state that violates this invariant: failure injection cannot affect unrelated test runs. Verify that existing guards do not already handle it.

Prioritize findings that affect timeout and partial response. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
