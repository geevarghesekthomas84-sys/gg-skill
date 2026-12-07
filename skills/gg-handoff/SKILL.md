---
name: gg-handoff
description: Produce a compact project handoff or session checkpoint so work can resume with evidence and clear next steps. Use when the user asks to save progress, prepare a handoff, or summarize unfinished implementation.
---

# Leave a useful checkpoint

Inspect the working tree and recent task evidence. Record the objective, current
behavior, changed files, decisions that constrain the next step, and unresolved
questions. Distinguish committed work from local edits and existing user changes.

Include exact verification commands and their observed results, plus what was not
tested. Link the smallest relevant source locations instead of copying large files.
For unfinished work, identify the next executable action and the evidence it should
produce. Do not turn a failed attempt into an established fact.

Return the handoff in chat unless the user requests a file or the project already
has an agreed checkpoint location. When saving a checkpoint, omit credentials,
private conversation details, and irrelevant logs. A handoff is a record; it does
not create a background task, scheduler, or automatic memory service.
