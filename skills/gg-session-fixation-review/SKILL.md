---
name: gg-session-fixation-review
description: Use for a read-only code review of changes to session ID rotation at authentication.
---

# Review session ID rotation at authentication

Establish the diff base and trace changed code for session ID rotation at authentication through callers and tests. Look for a concrete input or state that violates this invariant: pre-login session IDs cannot become authenticated. Verify that existing guards do not already handle it.

Prioritize findings that affect login from an existing session. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
