---
name: gg-handoff
description: Produce a compact project handoff or session checkpoint so work can resume with evidence and clear next steps. Use when the user asks to save progress, prepare a handoff, or summarize unfinished implementation.
---

# Leave a useful checkpoint

## What this skill does

Leave a checkpoint that lets another person or agent resume work without guessing.

## How to think

Treat the handoff as an evidence record. Distinguish committed changes, local
edits, existing user work, observed results, and unresolved assumptions.

## Workflow

1. Inspect the current objective, working tree, changed files, and relevant
   decisions. Confirm what behavior is implemented and what remains.
2. Record exact verification commands, observed results, and coverage limits.
   Link concise source locations instead of copying large files.
3. Identify the next executable action, its expected evidence, and any blocker
   requiring user input or external state.
4. Return the checkpoint in chat unless a file or established checkpoint location
   was requested. Omit credentials, private details, and irrelevant logs.

## Done when

The next worker can resume from a concrete action and verify its result. Do not
present failed attempts as success or create a background task from a handoff.
