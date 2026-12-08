---
name: gg-retrieval-grounding-review
description: Use for a read-only code review of changes to answers based on retrieved evidence.
---

# Review answers based on retrieved evidence

Establish the diff base and trace changed code for answers based on retrieved evidence through callers and tests. Look for a concrete input or state that violates this invariant: claims distinguish retrieved facts from model inference. Verify that existing guards do not already handle it.

Prioritize findings that affect missing source and conflicting documents. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
