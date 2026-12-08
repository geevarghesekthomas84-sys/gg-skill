---
name: gg-supply-chain-provenance-test
description: Use when adding or evaluating automated tests for artifact origin and build attestations.
---

# Test artifact origin and build attestations

Identify the public behavior of artifact origin and build attestations and the project's actual test runner. Build cases that can fail when this invariant breaks: published artifact traces to the reviewed source commit. Include mismatched digest and unsigned artifact, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
