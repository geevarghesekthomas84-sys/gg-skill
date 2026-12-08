<p align="center">
  <img src="assets/readme-hero.svg" alt="gg-skill: 500 engineering skills for Codex, Antigravity, and Claude Code" width="100%">
</p>

<p align="center">
  <strong>One catalog. Three coding agents. Your workflow.</strong><br>
  500 readable skills across 82 engineering topics.
</p>

<p align="center">
  <a href="#install-in-two-minutes">Get started</a> ·
  <a href="#choose-your-catalog">Explore the catalog</a> ·
  <a href="docs/ide-setup.md">IDE setup</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

---

## Install in two minutes

You need Node.js 22 or newer and an existing project folder. Clone this repository, then run the installer from the clone:

```sh
git clone https://github.com/geevarghesekthomas84-sys/gg-skill.git
cd gg-skill
```

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile core
node bin/gg.mjs doctor --target "C:\projects\my-app" --host all
```

Replace `C:\projects\my-app` with your existing project path. On macOS or Linux, use a path such as `/home/me/projects/my-app`. Use `--host codex`, `antigravity`, or `claude` if you only use one. Add `--dry-run` to preview the files before installation.

Open that project in your IDE and try a planning request:

| Host | Prompt |
| --- | --- |
| Codex | `Use $gg-plan to plan this change. Do not edit files yet.` |
| Antigravity | `Use the gg-plan skill to plan this change. Do not edit files yet.` |
| Claude Code | `/gg-plan Plan this change. Do not edit files yet.` |

See [IDE setup](docs/ide-setup.md) if a skill does not appear.

## Choose your catalog

`core` is the default and installs `gg-plan`, `gg-build`, `gg-debug`, and `gg-review`.

`full` installs 500 skills: the eight general workflows plus six task modes for each of 82 topics. The modes are **plan, build, debug, review, test, and docs**. Topics include API design, database migrations, accessibility, deployment, mobile apps, and agent tooling. Browse the [topic source](catalog/topics.tsv) or the [skill folders](skills/).

For example, `gg-pagination-test` targets pagination tests, while `gg-pagination-review` targets a read-only review of pagination changes. The 492 topic skills are generated from topic-specific constraints and checks. They have not each been evaluated in a live agent session.

To install the full catalog:

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full
```

The installer uses `.agents/skills/` for Codex and Antigravity, and `.claude/skills/` for Claude Code. Optional project instructions can be added with `--with-instructions`. It tracks the files it installs and preserves locally modified files when uninstalling. See the [installer reference](docs/installer.md) for updates, conflicts, and removal.

## Verify and contribute

```sh
node scripts/build-catalog.mjs --check
node scripts/validate.mjs
node --test
```

The 500-skill catalog and 25 installer tests passed on Windows, Linux, and macOS with Node.js 22 and 24 in [GitHub Actions](https://github.com/geevarghesekthomas84-sys/gg-skill/actions/runs/47982819949). This verifies the catalog and installer, not every skill’s answer quality. A Claude Code planning smoke test passed; Codex and Antigravity live discovery still need further verification. Details are in [verification notes](docs/verification.md).

To improve a workflow, edit its source in `skills/` or, for generated topic skills, edit `catalog/topics.tsv` and `scripts/build-catalog.mjs`, then run `npm run generate`. See [contributing](CONTRIBUTING.md).

gg-skill is [MIT licensed](LICENSE). [Report an issue](https://github.com/geevarghesekthomas84-sys/gg-skill/issues) or read the [security policy](SECURITY.md).
