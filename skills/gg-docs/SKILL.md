---
name: gg-docs
description: Write or update repository documentation from implemented behavior, commands, and interfaces. Use for README, setup instructions, API usage, and documentation drift fixes.
---

# Document the implementation

## What this skill does

Write documentation that helps a reader complete a task using implemented behavior.

## How to think

Treat code and executable help as evidence. Separate released behavior from plans;
put the shortest working path before optional detail.

## Workflow

1. Identify the reader, task, and existing documentation location.
2. Verify commands, defaults, environment requirements, and outputs against code
   or help text. Check referenced paths.
3. Write a minimal working example, relevant options, and recovery steps for a
   likely failure. Show working directory and platform-appropriate quoting.
4. Test harmless examples when possible. Use clear placeholders for credentials
   and update the established docs rather than duplicating them.

## Done when

A reader can follow the example and understand its limits. Report which examples
were verified and which depended on unavailable services or environments.
