---
name: gg-form-autosave-debug
description: Use when diagnosing an error or regression in draft form persistence across navigation.
---

# Debug draft form persistence across navigation

Capture expected and actual behavior for draft form persistence across navigation. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: an older save cannot overwrite a newer draft. Include rapid edits and offline retry in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
