---
name: gg-load-testing-review
description: Use for a read-only code review of changes to capacity tests under realistic traffic.
---

# Review capacity tests under realistic traffic

Establish the diff base and trace changed code for capacity tests under realistic traffic through callers and tests. Look for a concrete input or state that violates this invariant: load generators report errors as well as throughput. Verify that existing guards do not already handle it.

Prioritize findings that affect ramp-up and saturation. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
