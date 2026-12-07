---
name: gg-security
description: Perform a scoped defensive security review of application code, configuration, or a proposed change. Use when the user requests security analysis or hardening of a system they control.
---

# Review trust boundaries

Identify assets, caller identities, untrusted inputs, and the operations those
inputs can influence. Trace concrete paths from input to database, filesystem,
shell, browser output, or network requests. Inspect authentication separately from
authorization; a valid session does not establish permission for a particular object.

Check parsing, parameterization, output encoding, path containment, secret handling,
and sensitive logging where the code actually crosses a boundary. For dependencies,
use available manifest and advisory evidence, stating the tool and time checked.
Do not label a package vulnerable solely because it is old.

Use contained local examples to substantiate findings. Avoid live probing outside
the requested system. Never include secret values in the report; cite their location
and type. Rank findings by a realistic exploit path and impact, with file evidence,
confidence, and a correction that preserves intended functionality.

For hardening requests, implement scoped fixes and verify the rejected input plus
the legitimate path. For audit-only requests, return findings without modifying code.
