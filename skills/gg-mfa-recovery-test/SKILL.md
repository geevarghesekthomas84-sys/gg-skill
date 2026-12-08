---
name: gg-mfa-recovery-test
description: Use when adding or evaluating automated tests for multi-factor recovery codes and fallback.
---

# Test multi-factor recovery codes and fallback

Identify the public behavior of multi-factor recovery codes and fallback and the project's actual test runner. Build cases that can fail when this invariant breaks: one recovery code cannot be redeemed twice. Include concurrent redemption and lockout, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
