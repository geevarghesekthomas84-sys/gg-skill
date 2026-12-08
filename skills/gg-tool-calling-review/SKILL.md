---
name: gg-tool-calling-review
description: Use for a read-only code review of changes to agent tool selection and arguments.
---

# Review agent tool selection and arguments

Establish the diff base and trace changed code for agent tool selection and arguments through callers and tests. Look for a concrete input or state that violates this invariant: tool arguments satisfy schema and authorization before execution. Verify that existing guards do not already handle it.

Prioritize findings that affect invalid args and denied action. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
