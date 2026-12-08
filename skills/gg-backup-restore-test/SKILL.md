---
name: gg-backup-restore-test
description: Use when adding or evaluating automated tests for recoverable database backups.
---

# Test recoverable database backups

Identify the public behavior of recoverable database backups and the project's actual test runner. Build cases that can fail when this invariant breaks: a backup is usable only after a restore succeeds. Include restore into disposable database, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
