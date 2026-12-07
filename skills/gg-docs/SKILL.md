---
name: gg-docs
description: Write or update repository documentation from implemented behavior, commands, and interfaces. Use for README, setup instructions, API usage, and documentation drift fixes.
---

# Document the implementation

Start from the intended reader and the task they need to complete. Verify command
names, defaults, option behavior, environment requirements, and output against code
or executable help. Separate released capabilities from proposed work.

Put the shortest working path first, followed by relevant options and recovery
steps for likely failures. Use platform-appropriate quoting and clearly identify
the working directory. Keep credentials as obvious placeholders and avoid implying
that a sample hostname or GitHub account belongs to the project.

Test harmless example commands when possible. Check referenced local paths exist.
Do not run destructive examples or publish external documentation merely to verify
them. Update the existing documentation structure rather than duplicating guidance.

Report what documentation changed and which examples were verified. Flag any
instructions dependent on services or environments that were unavailable.
