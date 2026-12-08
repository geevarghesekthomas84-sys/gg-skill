---
name: gg-form-autosave-test
description: Use when adding or evaluating automated tests for draft form persistence across navigation.
---

# Test draft form persistence across navigation

Identify the public behavior of draft form persistence across navigation and the project's actual test runner. Build cases that can fail when this invariant breaks: an older save cannot overwrite a newer draft. Include rapid edits and offline retry, a normal case, and a relevant failure boundary.

Use fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.
