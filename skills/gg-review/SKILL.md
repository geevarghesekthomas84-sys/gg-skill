---
name: gg-review
description: Review a code diff for actionable correctness, compatibility, and regression issues with file-level evidence. Use for local change or pull request reviews; do not modify code on a review-only request.
---

# Review a change

## What this skill does

Review a change for actionable correctness, compatibility, and regression defects.

## How to think

Ask which concrete input or state makes the changed code fail. Check whether the
change introduced it and whether existing guards prevent it. Prefer demonstrated
impact over style preferences or hypothetical misuse.

## Workflow

1. Establish the comparison base and scope. Read the diff and relevant callers,
   contracts, and tests.
2. Trace changed behavior through a normal path and plausible failure paths,
   prioritizing data loss, authorization, and compatibility.
3. For each candidate, name its trigger and observable consequence. Use a contained
   reproducer when it resolves uncertainty cheaply.
4. Rank confirmed findings by impact; separate uncertainty and coverage gaps.

## Done when

Each finding gives severity, file and line, trigger, consequence, and correction
direction. If none are confirmed, say what was reviewed without claiming the code
is bug-free. Stay read-only and do not publish comments unless requested.
