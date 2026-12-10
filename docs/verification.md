# Verification scope

Version 0.7.1 fixes the package README's broken banner by using an absolute
image URL and including the SVG in the npm archive. The package check now
verifies both. README links to repository files also use absolute URLs so they
work from the GitHub Packages page.

Version 0.7.0 publishes a scoped GitHub npm package through a manual workflow.
The archive check verifies that the CLI, catalog, templates, and all 1,040 skills
are present while test and temporary files are absent. An offline install of the
tarball passed `list`, core installation for all three hosts, and `doctor`.
The publish workflow passed, and GitHub shows the package as public. An
authenticated installation directly from GitHub's npm registry has not been
tested; the local token lacks `read:packages`.

Version 0.6.0 adds offline skill search across names, descriptions, and skill
guidance. Search can filter by profile and cap results; CLI tests verify ranking,
JSON output, and invalid options. This improves discovery of the existing 1,040
skills without increasing the catalog size.

Version 0.5.1 makes review skills usable for current-code audits as well as diff
reviews. A review now asks for a comparison base only when there is a change;
otherwise it examines current behavior and states the coverage limit. This
addresses the tenant-access evaluation, whose fixture had no meaningful diff.
A fresh Claude Code read-only trial loaded the revised skill, identified the
cross-tenant read, and explicitly treated the fixture as a current-code audit
without claiming the issue was introduced by a change.

Version 0.5.0 rewrites all 1,040 skill files with explicit purpose, reasoning,
workflow, and completion guidance. The eight core skills were edited directly;
the 1,032 topic skills were regenerated from mode-specific workflows, nine domain
lenses, and each topic's distinct focus, invariant, and check. The validator now
checks these structural requirements for every file. Structure and generated
distinctness do not prove optimal agent behavior on every task.
After the rewrite, a fresh Claude Code planning trial loaded the revised
`gg-plan`, traced the fixture's restart behavior, compared implementation
boundaries, and gave acceptance checks without editing files. This is a
representative live check, not a catalog-wide pass rate.
Antigravity also loaded the revised `gg-authorization-review` from a fresh
install and reported the fixture's cross-tenant read with a concrete trigger,
impact, and correction, without editing files.

Version 0.4.0 adds 90 topics and reaches 1,040 skills: 172 topics with six
workflows each, plus eight core skills. Catalog validation checks all skill files,
metadata, unique topic slugs, and domain profiles. The added workflows have
distinct focus areas, invariants, and checks; this does not establish that every
agent response is useful. See [the live evaluation results](../evals/results-2026-12-08.md)
for the tested cases and client limits.
Claude Code and Antigravity each passed three read-only trials for the planning
and tenant-access cases. The Codex CLI could not read files under the local
Windows execution policy, so its skill behavior remains unscored.

Version 0.3.0 expands the catalog to exactly 500 skills. Local Windows validation
and all 25 installer tests passed. The 492 generated topic skills have distinct
domain constraints and checks, but metadata and filesystem tests do not establish
the quality of every agent response. Representative agent evaluations and the
remote CI matrix remain separate checks.

Version 0.2.0: all 25 integration tests passed locally on Windows with Node.js
26.13.1. The new cases cover all-host installation, shared-file ownership,
host-specific uninstall, v1 migration, cross-host conflicts, and CLI host selection.
Catalog, skill metadata, and plugin reference validation also passed. Live IDE
GUI discovery in the IDEs remains unverified. See the live CLI checks below.

## Live CLI checks

On December 8, 2026, the full profile was installed into an existing Snake project
for all three hosts. The installed-file doctor passed for all 16 copied skill files.
Claude Code successfully loaded `gg-plan` from its project skill directory and
returned a source-grounded high-score implementation plan without implementing it.
The test restricted the available tools to file reading and skill invocation.

Codex recognized the requested skill but could not inspect source files because
its configured execution runtime reported that a registered Core launch requires
an installed app. Its resulting plan was provisional, so this is not a successful
end-to-end runtime check. CLI results do not establish the graphical IDE behavior.

Antigravity's planning-mode CLI test produced no output and was stopped after
waiting beyond the requested 90-second response timeout. Its live skill discovery
remains unverified; installed paths and file hashes passed the local doctor check.

Initial local verification on December 8, 2026: all 16 integration tests passed
on Windows with Node.js 26.13.1, the catalog/plugin validator passed, and all
eight skills passed the Codex skill-creator metadata validator. Junction tests
required execution outside the restricted filesystem sandbox.

The repository includes an executable metadata validator and integration tests for
the copied-skill installer. Run both from the root:

```powershell
node scripts/validate.mjs
node --test
```

The test suite exercises previews, repeat installs, profile expansion, conflicts,
preservation of edited files, missing-file repair, ownership-path validation,
symlink/junction rejection, hardlink rejection, updates, rollback on write errors,
and CLI exit status with paths containing spaces.

The GitHub Actions matrix is configured for Node.js 22 and 24 across Windows,
Linux, and macOS. Its results are established only after the workflow runs on
GitHub. Local test results do not establish every platform's behavior.

Plugin manifests are checked for version alignment and source references. Native
plugin loading and user account configuration are separate runtime checks. One
successful Claude planning task is a smoke check, not a comprehensive skill evaluation.

To evaluate a workflow, install into a disposable sample repository, invoke its
name with a realistic task, and compare the resulting behavior with the request.
For example, ask `$gg-review` to review a known regression without fixing it, or
ask `$gg-debug` for a diagnosis-only investigation and confirm it remains read-only.
