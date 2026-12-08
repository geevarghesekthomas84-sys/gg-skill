---
name: gg-responsive-layout-review
description: Use for a read-only code review of changes to layouts across narrow and wide viewports.
---

# Review layouts across narrow and wide viewports

Establish the diff base and trace changed code for layouts across narrow and wide viewports through callers and tests. Look for a concrete input or state that violates this invariant: content remains usable without horizontal overflow. Verify that existing guards do not already handle it.

Prioritize findings that affect phone tablet and desktop widths. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
