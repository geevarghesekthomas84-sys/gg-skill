---
name: gg-supply-chain-provenance-review
description: Use for a read-only code review of changes to artifact origin and build attestations.
---

# Review artifact origin and build attestations

Establish the diff base and trace changed code for artifact origin and build attestations through callers and tests. Look for a concrete input or state that violates this invariant: published artifact traces to the reviewed source commit. Verify that existing guards do not already handle it.

Prioritize findings that affect mismatched digest and unsigned artifact. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
