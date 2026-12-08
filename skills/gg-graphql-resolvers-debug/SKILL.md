---
name: gg-graphql-resolvers-debug
description: Use when diagnosing an error or regression in GraphQL field resolution and permissions.
---

# Debug GraphQL field resolution and permissions

Capture expected and actual behavior for GraphQL field resolution and permissions. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.

Test hypotheses against this invariant: nested fields enforce the same object access rules. Include nested unauthorized field and batching in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.
