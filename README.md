<div align="center">

# gg

### A focused engineering toolkit for Codex, Antigravity, and Claude Code

Plan clearly. Build working changes. Verify what matters.

![Version](https://img.shields.io/badge/version-0.2.0-16a085)
![Node](https://img.shields.io/badge/Node.js-22%2B-417e38)
![License](https://img.shields.io/badge/license-MIT-blue)

[Quick start](#quick-start) · [Workflows](#workflows) · [Installer](#installer) · [Contributing](CONTRIBUTING.md)

</div>

gg gives Codex, Antigravity IDE, and Claude Code eight reusable engineering workflows, a project instruction
template, and a dependency-free installer. Start with four core skills or install
the complete set. All workflows are plain Markdown you can read and customize.

Inspired by the workflow-toolkit approach of [ECC](https://github.com/affaan-m/ECC).
gg is an independent implementation with original workflows and installer code.
It is not affiliated with OpenAI or ECC and does not claim ECC feature parity.

## Quick start

Requirements: Node.js 22 or newer, Git, and one of the supported environments with local skill
support. Clone or download this repository, then open a terminal in its root.

```powershell
git clone https://github.com/geevarghesekthomas84-sys/gg.git
cd gg
```

No `npm install` or API key is needed for the installer.
Each host still requires its own normal installation and account setup.

Preview the files gg would install into an **existing project directory**:

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full --dry-run
```

Apply the install, then check it:

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full
node bin/gg.mjs doctor --target "C:\projects\my-app" --host all
```

On macOS or Linux, replace the target with a path such as `/home/me/projects/my-app`.
The same Node commands work on all three platforms. Paths above are examples;
replace them with your actual project path.

Open that project in your IDE. In Codex, try:

```text
Use $gg-plan to plan adding CSV export to this application.
Use $gg-build to implement the CSV export and verify the acceptance criteria.
Use $gg-review to review my uncommitted changes for regressions.
```

In Claude Code, invoke `/gg-plan` or `/gg-review`. In Antigravity, ask the agent
to use the `gg-plan` skill and inspect it in the Customizations menu. Reload the
agent session if new skills do not appear.

## Supported hosts

| Host option | Environment | Installed skills | Optional instructions |
| --- | --- | --- | --- |
| `codex` (default) | Codex CLI, desktop app, IDE integration | `.agents/skills/gg-*/SKILL.md` | `AGENTS.md` |
| `antigravity` | Antigravity IDE and compatible App/CLI | `.agents/skills/gg-*/SKILL.md` | `AGENTS.md` |
| `claude` | Claude Code CLI and IDE integration | `.claude/skills/gg-*/SKILL.md` | `CLAUDE.md` |
| `all` | All three in one project | Both directories, shared files written once | Both instruction files |

The project paths follow the official [Codex skills](https://developers.openai.com/codex/skills/),
[Antigravity skills](https://antigravity.google/docs/skills/), and
[Claude Code skills](https://code.claude.com/docs/en/skills) documentation.
The `claude` adapter targets Claude Code, not the general Claude web chat.
See [IDE setup and smoke checks](docs/ide-setup.md) for details and verification limits.

## Workflows

| Skill | Outcome | Profile |
| --- | --- | --- |
| `$gg-plan` | Implementation plan grounded in the repository | core, full |
| `$gg-build` | Complete behavior with relevant verification | core, full |
| `$gg-debug` | Reproducer, causal explanation, and requested fix | core, full |
| `$gg-review` | Actionable findings backed by code evidence | core, full |
| `$gg-test` | Tests for contracts, boundaries, and regressions | full |
| `$gg-security` | Scoped defensive review of trust boundaries | full |
| `$gg-docs` | Documentation checked against the implementation | full |
| `$gg-handoff` | Compact checkpoint with evidence and next steps | full |

The `$` examples in the table use Codex syntax; use `/gg-name` in Claude Code
or ask for the skill by name in Antigravity. Skill selection
and execution depend on the host. These are instructions, not background
agents or automatically enforced policies.

## Installer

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
- `--with-instructions` installs the [starter instructions](templates/AGENTS.md)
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

## Native plugin option

A native Codex marketplace manifest is also included for users of a Codex version
with `plugin marketplace add` and `plugin add`. From a local checkout:

```powershell
codex plugin marketplace add "C:\path\to\gg"
codex plugin add gg@gg
```

Use your actual checkout path. The plugin exposes all eight skills; it does not
install the project `AGENTS.md`. Use either the plugin or the copied skills in a
given project to avoid duplicate skill names. Plugin lifecycle is managed by Codex,
so the gg installer's `doctor` and `uninstall` do not apply to plugin installs.

The manifests are statically validated. A native plugin installation and skill
invocation must still be tested in your chosen Codex client. This release bundles
no hooks or MCP servers, so there is no `/hooks` trust step for gg.

## Project layout

```text
gg/
  skills/                 Eight canonical SKILL.md workflows
  templates/AGENTS.md      Optional project instructions
  bin/gg.mjs              Command-line interface
  src/installer.mjs       Ownership, preflight, and file lifecycle
  src/hosts.mjs           IDE paths and shared-file ownership mapping
  catalog.json            Core and full profiles
  .codex-plugin/          Native Codex plugin manifest
  .agents/plugins/        Local repository marketplace
  test/                   Filesystem and CLI integration tests
  .github/workflows/      Windows, Linux, and macOS CI matrix
```

## Development

```powershell
node scripts/validate.mjs
node --test
```

These commands require no downloaded dependencies. CI is configured for Node.js
22 and 24 on Windows, Linux, and macOS. A configured matrix is not a claim that
those remote jobs have already passed. See [verification notes](docs/verification.md).

The installer rolls back completed writes after synchronous errors where possible.
It rejects symbolic links, junctions, hardlinked destination files, and ownership
paths outside its supported layout. It is designed for a local project with one
installer process at a time, not adversarial concurrent filesystem changes or
crash-safe transactions. See [security and reporting](SECURITY.md).

## Publish your copy

The source is ready for a repository named `gg`. See the
[GitHub publishing guide](docs/publishing.md) for creating the remote and pushing.
The package is marked private to prevent accidental npm publishing; GitHub hosting
does not require an npm package.

## License

[MIT](LICENSE). Contributions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).
