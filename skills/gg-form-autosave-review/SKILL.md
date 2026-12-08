---
name: gg-form-autosave-review
description: Use for a read-only code review of changes to draft form persistence across navigation.
---

# Review draft form persistence across navigation

Establish the diff base and trace changed code for draft form persistence across navigation through callers and tests. Look for a concrete input or state that violates this invariant: an older save cannot overwrite a newer draft. Verify that existing guards do not already handle it.

Prioritize findings that affect rapid edits and offline retry. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
