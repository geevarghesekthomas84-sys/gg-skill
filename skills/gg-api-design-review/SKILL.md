---
name: gg-api-design-review
description: Use for a read-only code review of changes to public interface design.
---

# Review public interface design

Establish the diff base and trace changed code for public interface design through callers and tests. Look for a concrete input or state that violates this invariant: callers can handle errors without parsing message text. Verify that existing guards do not already handle it.

Prioritize findings that affect consumer examples and error cases. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
