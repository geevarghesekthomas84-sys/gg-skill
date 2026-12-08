---
name: gg-media-capture-test
description: Use when adding or evaluating automated tests for camera and microphone capture workflows.
---

# Test camera and microphone capture workflows

Identify the public behavior of camera and microphone capture workflows and the project's actual test runner. Build cases that can fail when this invariant breaks: denied capture permissions leave a usable alternative. Include permission denial and interrupted capture, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
