---
name: gg-import-pipelines-review
description: Use for a read-only code review of changes to CSV and JSON ingestion.
---

# Review CSV and JSON ingestion

Establish the diff base and trace changed code for CSV and JSON ingestion through callers and tests. Look for a concrete input or state that violates this invariant: bad rows are reported without corrupting accepted rows. Verify that existing guards do not already handle it.

Prioritize findings that affect mixed valid and invalid batch. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.
