---
name: gg-backup-restore-plan
description: Use when the user requests a design or implementation plan for recoverable database backups.
---

# Plan recoverable database backups

Inspect the existing entry points, contracts, and tests for recoverable database backups. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: a backup is usable only after a restore succeeds. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include restore into disposable database. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
