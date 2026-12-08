---
name: gg-load-testing-debug
description: Use when diagnosing an error or regression in capacity tests under realistic traffic.
---

# Debug capacity tests under realistic traffic

Capture expected and actual behavior for capacity tests under realistic traffic. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: load generators report errors as well as throughput. Include ramp-up and saturation in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
