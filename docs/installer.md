# Installer reference

```text
node bin/gg.mjs list
node bin/gg.mjs install --target <project> --host codex --profile core
node bin/gg.mjs install --target <project> --host all --profile full --with-instructions
node bin/gg.mjs doctor --target <project> --host all --json
node bin/gg.mjs uninstall --target <project> --host claude --dry-run
node bin/gg.mjs uninstall --target <project> --host all
```

- `--target` is explicit and must already exist. The installer never changes your
  global Codex configuration, models, permission settings, or installed plugins.
- `core` is the default. Installation is additive: moving from full to core keeps
  previously installed skills. Uninstall first for a clean profile switch.
- `--host` selects `codex`, `antigravity`, `claude`, or `all`; the default remains
  `codex` for older commands. Use the same host selection for doctor and uninstall.
- `--with-instructions` installs the [starter instructions](../templates/AGENTS.md)
  under the host-specific filenames. `--with-agents` is a backwards-compatible alias. If you
  already have an unowned destination instruction file, installation stops before making changes.
  Merge the template manually if you want to preserve your existing instructions.
- Each owned file is recorded with a SHA-256 hash in `.gg/install-state.json`.
  Existing unowned files and modified owned files cause an install conflict.
- Version 2 ownership state tracks each host. Codex and Antigravity share skills
  and instructions; removing one registered host preserves the other's files.
  A version 1 state is migrated as Codex ownership on the next mutation. Dry runs
  and doctor do not rewrite it. Do not use the old v0.1 installer on v2 state.
- Host registration tracks installer ownership, not IDE discovery. Antigravity may
  already see skills installed for Codex; register both hosts before relying on
  shared-file preservation. Updating a shared skill updates it for both hosts.
- Rerun install from an updated checkout to update unchanged managed skills.
  To keep a local customization, copy it to a differently named skill, then remove
  the conflicting managed file deliberately before reinstalling.
- Uninstall deletes only unchanged files recorded in its state. Modified files
  are preserved and remain recorded. Empty directories are left in place.
- `doctor` checks copied files against the ownership record. Missing or modified
  files and absent installations return exit code 1. It does not validate Codex
  authentication, model access, or the semantic quality of skill outputs.
- `--dry-run` performs validation without writing. `--json` provides structured
  successful results; errors are reported on stderr with exit code 1.

Keep `.gg/install-state.json` on the machine where you install; it is ignored by
this repository. You may commit installed `.agents/skills/` files to share them
with teammates. A fresh clone lacks ownership state and will not adopt these files;
update shared skills from the original managed checkout or review changes manually.

## Runtime and filesystem limits

The installer rolls back completed writes after synchronous errors where possible.
It rejects symbolic links, junctions, hardlinked destination files, and ownership
paths outside its supported layout. Run one installer process at a time. It is not
a crash-safe transaction system. See [security and reporting](../SECURITY.md).
