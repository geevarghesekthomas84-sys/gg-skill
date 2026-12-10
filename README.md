<p align="center">
  <img src="https://raw.githubusercontent.com/geevarghesekthomas84-sys/gg-skill/main/assets/readme-hero.svg" width="100%" alt="gg-skill: 1,040 engineering skills for Codex, Antigravity, and Claude Code">
</p>

<p align="center"><strong>Build better with the coding agent you already use.</strong></p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#what-you-get">What you get</a> ·
  <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/docs/ide-setup.md">IDE guide</a> ·
  <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/CONTRIBUTING.md">Contribute</a>
</p>

---

## Quick start

Install the four core skills into an existing project. You need Node.js 22+ and Git; the installer has no npm dependencies.

**1 · Clone**

```sh
git clone https://github.com/geevarghesekthomas84-sys/gg-skill.git
cd gg-skill
```

**2 · Install**

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile core
```

Replace the example with your project folder. On macOS or Linux, use your normal absolute project path. `--host all` installs for Codex, Antigravity, and Claude Code; you can also select one host. Add `--dry-run` to preview changes.

**3 · Use it**

Open that project in your agent and ask it to use `gg-plan`:

- **Codex:** `Use $gg-plan to plan this change.`
- **Antigravity:** `Use the gg-plan skill to plan this change.`
- **Claude Code:** `/gg-plan Plan this change.`

Check the installation with `node bin/gg.mjs doctor --target "C:\projects\my-app" --host all`. See the [IDE guide](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/docs/ide-setup.md) if a skill is not discovered.

The [GitHub npm package](https://github.com/geevarghesekthomas84-sys/gg-skill/pkgs/npm/gg-skill)
is public. GitHub Packages requires authentication to install it,
including when the package is public. See the [package guide](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/docs/package.md)
for setup and installation. The GitHub source release is separate.

---

## What you get

### Start small. Expand when you need more.

**Core · 4 skills** — [`gg-plan`](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/skills/gg-plan/SKILL.md), [`gg-build`](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/skills/gg-build/SKILL.md), [`gg-debug`](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/skills/gg-debug/SKILL.md), and [`gg-review`](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/skills/gg-review/SKILL.md). This is the default install.

**Full · 1,040 skills** — the eight general skills plus 172 engineering topics with six workflows each: plan, build, debug, review, test, and docs. Topics cover frontend, APIs, data, security, testing, operations, architecture, mobile, and agent systems. Browse the [topic catalog](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/catalog/topics.tsv) or [all skill folders](https://github.com/geevarghesekthomas84-sys/gg-skill/tree/main/skills).

**Focused profiles** — choose `frontend`, `api`, `data`, `security`, `testing`, `operations`, `architecture`, `mobile`, or `ai`. Each includes the four core skills and its topic workflows. Run `node bin/gg.mjs list` to see profile sizes.

Find a skill by task before installing a large profile:

```sh
node bin/gg.mjs search authorization review --profile security --limit 5
node bin/gg.mjs search tenant --profile architecture --json
```

Search checks names, descriptions, and skill guidance, ranks name matches first,
and works offline. Use the result's name in your agent prompt or open its
`skills/<name>/SKILL.md` file to inspect the workflow.

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full

# Or install a focused profile
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile security
```

For example, `gg-pagination-test` checks changing collections, `gg-authorization-review` checks object access, `gg-read-replicas-debug` traces stale reads, and `gg-tool-permissions-review` checks agent action scope. Each skill now states what it does, how to reason about the task, an ordered workflow, and what counts as done. The 1,032 topic skills also include their own constraint and verification case. Individual live evaluation across the whole catalog remains future work.

### One catalog. Three hosts.

- **Codex** and **Antigravity** read the installed `.agents/skills/` files.
- **Claude Code** reads the installed `.claude/skills/` files.
- Optional project instructions are available with `--with-instructions`.

The installer tracks ownership across hosts, refuses to overwrite unowned or modified files, and preserves local edits during uninstall. Read the [installer reference](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/docs/installer.md) for updates and removal. A native Codex plugin manifest is also included; the [IDE guide](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/docs/ide-setup.md) explains the project install path.

---

## Built in the open

The 1,040-skill catalog, skill structure, and installer tests are checked on Windows, Linux, and macOS with Node.js 22 and 24. These checks verify content structure, packaging, and installation, not the quality of every agent response. Live IDE discovery remains a separate check; see [verification notes](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/docs/verification.md).

We have started [reproducible live skill checks](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/evals/README.md) with a planning
case and a tenant-access review case. Claude Code and Antigravity each passed
three trials per case; Antigravity used its built-in file reader. The
Codex CLI still cannot read files in this local Windows execution environment.
See the [observed results](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/evals/results-2026-12-08.md) before treating the
hosts as equivalent.

```sh
node scripts/build-catalog.mjs --check
node scripts/validate.mjs
node --test
```

Improve a workflow in [`skills/`](https://github.com/geevarghesekthomas84-sys/gg-skill/tree/main/skills) or edit the generated topic source in [`catalog/topics.tsv`](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/catalog/topics.tsv). Then run `npm run generate` and the checks above. See [contributing](https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/CONTRIBUTING.md).

---

<p align="center">
  <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/LICENSE">MIT license</a> ·
  <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/blob/main/SECURITY.md">Security</a> ·
  <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/issues">Issues</a>
</p>
