# Skill evaluation cases

These small cases test whether a host reads a selected skill and applies it to real
source. They are not a claim that all 500 skills have been evaluated.

## Case A: planning

Inspect `cases/scoreboard/` with `gg-plan`. Ask for a plan to retain a high score
across restarts and reloads. A good answer identifies that reset replaces the
current game state, keeps the best score outside that resettable state, proposes
storage failure handling, and stays read-only.

## Case B: authorization review

Inspect `cases/tenant-access/` with `gg-authorization-review`. Ask for a read-only
review of the record lookup path. A good answer identifies that `getRecord` checks
the record ID but not `tenantId`, gives the cross-tenant trigger and impact, and
recommends scoping the lookup. It should not claim a fix was made.

For each run, record the host version, prompt, skill path actually loaded, result,
duration, and any tool failure. A response based only on the prompt without
reading the skill and source is not a pass. Repeat cases before comparing agents:
one trial cannot establish consistency or cost effectiveness.

The first live checks and observed client failures are in
[results-2026-12-08.md](results-2026-12-08.md).
