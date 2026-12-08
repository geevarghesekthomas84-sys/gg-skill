---
name: gg-dependency-injection-debug
description: Use when diagnosing an error or regression in replaceable external dependencies.
---

# Debug replaceable external dependencies

## What this skill does

Locate the first incorrect boundary in replaceable external dependencies and fix it when the user requested a fix.

## How to think

Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: production wiring and test wiring share one contract. Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.

## Workflow

1. Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.
2. Trace the relevant value or state through replaceable external dependencies. Compare a passing path with the failing path and inspect the first divergence.
3. Test the leading hypothesis with a focused observation; include startup and fake implementation when it can discriminate causes. Avoid repeating an experiment that adds no evidence.
4. If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.

## Done when

The evidence shows why the rule failed (production wiring and test wiring share one contract) and whether the correction restores it.

## What to deliver

Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.
