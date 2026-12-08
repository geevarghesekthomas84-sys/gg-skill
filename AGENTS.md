# Working on gg-skill

gg-skill is a dependency-free Node.js toolkit that installs skills for Codex, Antigravity,
and Claude Code into a chosen project.

- `node scripts/validate.mjs` checks the catalog and skill metadata.
- `node --test` exercises the installer against disposable directories.
- `src/installer.mjs` owns file lifecycle; `bin/gg.mjs` owns command-line parsing.
- `src/hosts.mjs` maps host paths. Codex and Antigravity share files: preserve them until the last registered owner uninstalls.
- Keep canonical workflows in `skills/`. Do not edit installed copies to change the distribution.
- Generated topic workflows come from `catalog/topics.tsv` and `scripts/build-catalog.mjs`. Edit the source and regenerate; the check mode must stay clean.
- Keep domain profiles derived from the topic catalog and include the four core skills.
- Installer changes must preserve user edits, reject paths outside the target, and keep dry runs free of writes.
- Test changes to ownership, uninstall, conflicts, and path handling with real temporary files.
- Document new CLI behavior in README.md. Do not claim a platform has passed until it has been tested.
