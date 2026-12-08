---
name: gg-compatibility-matrix-review
description: Use for a read-only code review of changes to tests across supported runtimes and clients.
---

# Review tests across supported runtimes and clients

Establish the diff base and trace changed code for tests across supported runtimes and clients through callers and tests. Look for a concrete input or state that violates this invariant: declared support has a passing representative check. Verify that existing guards do not already handle it.

Prioritize findings that affect old client and latest runtime. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
