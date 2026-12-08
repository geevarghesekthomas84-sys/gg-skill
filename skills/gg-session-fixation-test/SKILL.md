---
name: gg-session-fixation-test
description: Use when adding or evaluating automated tests for session ID rotation at authentication.
---

# Test session ID rotation at authentication

Identify the public behavior of session ID rotation at authentication and the project's actual test runner. Build cases that can fail when this invariant breaks: pre-login session IDs cannot become authenticated. Include login from an existing session, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
