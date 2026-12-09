---
name: gg-review
description: Review code or a diff for actionable correctness, compatibility, and regression issues with file-level evidence. Use for code audits, local changes, or pull requests; do not modify code on a review-only request.
---

# Review a change

## What this skill does

Review current code or a change for actionable correctness, compatibility, and regression defects.

## How to think

Ask which concrete input or state makes the code fail and whether existing guards
prevent it. For a diff review, also check whether the change introduced the defect.
Prefer demonstrated impact over style preferences or hypothetical misuse.

## Workflow

1. Establish the requested scope. Read the diff and comparison base when there is
   one; otherwise inspect current behavior without inventing a change. Read
   relevant callers, contracts, and tests.
2. Trace the behavior through a normal path and plausible failure paths,
   prioritizing data loss, authorization, and compatibility.
3. For each candidate, name its trigger and observable consequence. Use a contained
   reproducer when it resolves uncertainty cheaply.
4. Rank confirmed findings by impact; separate uncertainty and coverage gaps.

## Done when

Each finding gives severity, file and line, trigger, consequence, and correction
direction. If none are confirmed, say what was reviewed without claiming the code
is bug-free. Stay read-only and do not publish comments unless requested.
