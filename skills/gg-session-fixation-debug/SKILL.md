---
name: gg-session-fixation-debug
description: Use when diagnosing an error or regression in session ID rotation at authentication.
---

# Debug session ID rotation at authentication

Capture expected and actual behavior for session ID rotation at authentication. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: pre-login session IDs cannot become authenticated. Include login from an existing session in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
