---
name: gg-media-capture-review
description: Use for a read-only code review of changes to camera and microphone capture workflows.
---

# Review camera and microphone capture workflows

Establish the diff base and trace changed code for camera and microphone capture workflows through callers and tests. Look for a concrete input or state that violates this invariant: denied capture permissions leave a usable alternative. Verify that existing guards do not already handle it.

Prioritize findings that affect permission denial and interrupted capture. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
