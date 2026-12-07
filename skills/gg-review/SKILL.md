---
name: gg-review
description: Review a code diff for actionable correctness, compatibility, and regression issues with file-level evidence. Use for local change or pull request reviews; do not modify code on a review-only request.
---

# Review a change

Establish the review scope and comparison base. Read the diff, then surrounding
callers, contracts, and tests needed to understand changed behavior. For each
candidate issue, identify the triggering input and observable consequence. Check
whether the issue is introduced by the change and whether existing guards prevent it.

Prioritize data loss, authorization mistakes, incorrect behavior, compatibility
breaks, and missing tests for concrete failure paths. Do not inflate style preferences
or hypothetical misuse into blocking bugs. Use a small reproducer when uncertainty
can be resolved cheaply and without external side effects.

Return findings ordered by impact. Each finding should include severity, a file
and line, the trigger, the consequence, and a useful correction direction. Separate
unverified concerns from confirmed findings. If none are found, say so and explain
coverage gaps instead of inventing findings. Do not claim the code is bug-free.

Remain read-only unless the user also requested fixes. Do not post comments to a
remote review automatically; a local review response does not authorize publication.
