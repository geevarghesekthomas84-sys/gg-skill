---
name: gg-security
description: Perform a scoped defensive security review of application code, configuration, or a proposed change. Use when the user requests security analysis or hardening of a system they control.
---

# Review trust boundaries

## What this skill does

Review or harden a system the user controls at the trust boundaries that matter.

## How to think

Identify actor, asset, untrusted input, and enforcement point. Authentication and
authorization are separate: a valid session does not grant access to every object.
Rank risk by a realistic path and impact, not by a checklist label.

## Workflow

1. Map inputs to protected operations: database, filesystem, shell, browser output,
   and network calls. Trace a concrete path through the relevant boundary.
2. Inspect the controls that path actually uses: validation, parameterization,
   encoding, path containment, object access, secrets, and sensitive logging.
3. Test a contained denied example and a legitimate example. For dependencies,
   use manifest and advisory evidence; age alone is not a vulnerability.
4. For hardening, fix the owning boundary and rerun both examples. For audit-only
   work, return findings without editing code or probing unrelated live systems.

## Done when

Each finding has a trigger, impact, source evidence, confidence, and correction
that preserves intended use. Report secret locations and types, never their values.
