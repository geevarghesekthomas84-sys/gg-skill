---
name: gg-session-fixation-plan
description: Use when the user requests a design or implementation plan for session ID rotation at authentication.
---

# Plan session ID rotation at authentication

Inspect the existing entry points, contracts, and tests for session ID rotation at authentication. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.

Design for this invariant: pre-login session IDs cannot become authenticated. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include login from an existing session. A planning-only request ends with a plan; do not edit code unless implementation was also requested.
