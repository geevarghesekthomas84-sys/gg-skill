---
name: gg-internationalization-review
description: Use for a read-only code review of changes to translated interface strings and plural rules.
---

# Review translated interface strings and plural rules

Establish the diff base and trace changed code for translated interface strings and plural rules through callers and tests. Look for a concrete input or state that violates this invariant: missing translations never hide required actions. Verify that existing guards do not already handle it.

Prioritize findings that affect plural counts and fallback locale. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
