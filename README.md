<p align="center">
  <img src="assets/readme-hero.svg" alt="gg-skill — Good workflows. Great builds. Five hundred engineering skills for Codex, Antigravity, and Claude Code." width="100%">
</p>

<p align="center">
  <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/actions/workflows/ci.yml"><img src="https://github.com/geevarghesekthomas84-sys/gg-skill/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  &nbsp; <code>v0.3.0</code> &nbsp; <code>Node.js 22+</code> &nbsp; <a href="LICENSE">MIT license</a>
</p>

<p align="center">
  <strong>A shared engineering toolkit for your coding agents.</strong><br>
  500 focused skills. Plain Markdown. Install only what you need.
</p>

<p align="center">
  <a href="#get-started">Get started</a> &nbsp;·&nbsp;
  <a href="#the-toolkit">Explore the skills</a> &nbsp;·&nbsp;
  <a href="docs/ide-setup.md">IDE setup</a> &nbsp;·&nbsp;
  <a href="docs/installer.md">Installer reference</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

---

## Your agent. A more consistent workflow.

gg-skill gives your coding agent 500 original, readable workflows for planning, implementation, debugging, review, testing, and documentation. Keep the same working approach as you move between editors, and customize the Markdown to fit your projects. The 492 topic workflows are generated from domain-specific constraints; they have not each been evaluated with an agent.

<table>
<tr>
<td width="33%" valign="top">
<strong>01 &nbsp; Bring your IDE</strong><br><br>
Use Codex, Antigravity, or Claude Code. One installer puts skills in each host’s project directory.
</td>
<td width="33%" valign="top">
<strong>02 &nbsp; Keep it readable</strong><br><br>
Every workflow is a short <code>SKILL.md</code>. Read it, edit it, and see exactly what it asks your agent to do.
</td>
<td width="33%" valign="top">
<strong>03 &nbsp; Stay in control</strong><br><br>
Preview changes before installing. Track owned files. Preserve your edits when uninstalling.
</td>
</tr>
</table>

## Get started

You need **Node.js 22+**, **Git**, and a supported coding agent. Your agent uses its existing account setup; the installer needs no API key or npm dependencies.

**1. Get gg-skill**

```sh
git clone https://github.com/geevarghesekthomas84-sys/gg-skill.git
cd gg-skill
```

**2. Install into your project**

Replace the example with an **existing project folder**. Use `--host all` for all three hosts, or choose `codex`, `antigravity`, or `claude`.

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile core
```

On macOS or Linux, use your project path, such as `/home/me/projects/my-app`. Add `--dry-run` to preview the install without writing files.

**3. Open your project and try a skill**

| In your agent | Try this |
| :--- | :--- |
| **Codex** | `Use $gg-plan to plan adding CSV export. Do not implement it yet.` |
| **Claude Code** | `/gg-plan Plan adding CSV export. Do not implement it yet.` |
| **Antigravity** | `Use the gg-plan skill to plan adding CSV export. Do not implement it yet.` |

Reload the agent session if new skills do not appear. Then check the installation:

```powershell
node bin/gg.mjs doctor --target "C:\projects\my-app" --host all
```

[IDE setup and troubleshooting →](docs/ide-setup.md)

## The toolkit

Start with **core** for four everyday workflows, or choose **full** for all 500 skills. Full covers 82 engineering topics, each with plan, build, debug, review, test, and docs variants, plus the eight original workflows. Examples include API pagination, database migrations, accessibility, CI, mobile offline storage, and agent tool calling. See [the topic catalog](catalog/topics.tsv).

| | Skill | What you get | Profile |
| :--- | :--- | :--- | :--- |
| **01** | [`gg-plan`](skills/gg-plan/SKILL.md) | A plan grounded in your codebase, with acceptance checks | Core |
| **02** | [`gg-build`](skills/gg-build/SKILL.md) | A complete implementation with relevant verification | Core |
| **03** | [`gg-debug`](skills/gg-debug/SKILL.md) | A reproducible failure, its cause, and a requested fix | Core |
| **04** | [`gg-review`](skills/gg-review/SKILL.md) | Prioritized findings backed by code evidence | Core |
| **05** | [`gg-test`](skills/gg-test/SKILL.md) | Tests for behavior, boundaries, and regressions | Full |
| **06** | [`gg-security`](skills/gg-security/SKILL.md) | A scoped defensive review of trust boundaries | Full |
| **07** | [`gg-docs`](skills/gg-docs/SKILL.md) | Documentation checked against the implementation | Full |
| **08** | [`gg-handoff`](skills/gg-handoff/SKILL.md) | A compact checkpoint with evidence and next steps | Full |

**Full includes Core.** With no profile flag, gg-skill installs Core. A topic skill follows the pattern `gg-<topic>-<task>`, such as `gg-pagination-test`. The existing `gg-*` skill names and `bin/gg.mjs` command remain available for installed projects. These skills guide your agent; they do not create background agents or enforce policies automatically.

## Three hosts. One source of truth.

| Host | Project skill directory | Optional project instructions |
| :--- | :--- | :--- |
| **Codex** · CLI, app, IDE integration | `.agents/skills/` | `AGENTS.md` |
| **Antigravity** · IDE, compatible app and CLI | `.agents/skills/` | `AGENTS.md` |
| **Claude Code** · CLI and IDE integration | `.claude/skills/` | `CLAUDE.md` |

Codex and Antigravity share files. gg-skill tracks registered owners so removing one host keeps files used by the other. Add `--with-instructions` to install optional instructions; existing unowned files are never overwritten.

<details>
<summary><strong>Installation, updates, and removal</strong></summary>

Run these from the gg-skill checkout, replacing the target with your project folder:

```powershell
# Preview the complete installation
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full --dry-run

# Inspect installed files
node bin/gg.mjs doctor --target "C:\projects\my-app" --host all

# Preview removal for Claude Code only
node bin/gg.mjs uninstall --target "C:\projects\my-app" --host claude --dry-run

# Remove unchanged managed files for all hosts
node bin/gg.mjs uninstall --target "C:\projects\my-app" --host all
```

To update skills, rerun install from an updated gg-skill checkout. Locally modified or unowned files cause a conflict before installation writes anything. Uninstall preserves edited files. Switching profiles is additive.

[Complete installer reference →](docs/installer.md)

</details>

<details>
<summary><strong>Prefer a native Codex plugin?</strong></summary>

On a Codex version with native plugin support:

```powershell
codex plugin marketplace add "C:\path\to\gg-skill"
codex plugin add gg@gg
```

Use your actual gg-skill checkout path. The plugin exposes the canonical skills but does not install project instructions. Choose either the plugin or copied project skills to avoid duplicate names.

Plugin lifecycle belongs to Codex; gg-skill’s `doctor` and `uninstall` only manage copied skills. The plugin manifests are statically checked; native plugin loading remains unverified. No hooks or MCP servers are bundled.

</details>

## Tested, with the limits visible

The previous eight-skill release passed 25 installer tests across Windows, Linux, and macOS on Node.js 22 and 24. [View that run →](https://github.com/geevarghesekthomas84-sys/gg-skill/actions/runs/47901144364). The 500-skill release has its own validation gate and has passed 25 local installer tests on Windows.

| Check | Result |
| :--- | :--- |
| Install, update, uninstall, previews, and conflict handling | Passed |
| Shared host ownership and older-state migration | Passed |
| Claude Code CLI · load `gg-plan` and produce a source-grounded plan | Passed |
| Codex CLI · complete planning smoke test | Blocked by the local execution runtime |
| Antigravity CLI · live skill discovery | Unverified; test did not respond |
| Graphical IDE discovery and native plugin loading | Not yet verified |

[Verification notes →](docs/verification.md) · [Security and reporting →](SECURITY.md)

## Make it yours

Edit the canonical workflows in `skills/`, then install them into your project. The source is small and has no npm dependencies.

```sh
node scripts/build-catalog.mjs --check
node scripts/validate.mjs
node --test
```

| Explore | Start here |
| :--- | :--- |
| Add or improve a skill | [Contributing guide](CONTRIBUTING.md) |
| Understand installation | [Installer reference](docs/installer.md) |
| Configure your editor | [IDE setup guide](docs/ide-setup.md) |
| Adapt the project instructions | [Starter template](templates/AGENTS.md) |
| Publish your own copy | [Publishing guide](docs/publishing.md) |

---

<p align="center">
  <strong>Small workflows. Useful habits. Better handoffs.</strong><br><br>
  Built independently, inspired by <a href="https://github.com/affaan-m/ECC">ECC</a>.<br>
  Original workflows and installer code. Not affiliated with OpenAI or ECC.<br><br>
  <a href="LICENSE">MIT licensed</a> &nbsp;·&nbsp; <a href="https://github.com/geevarghesekthomas84-sys/gg-skill/issues">Report an issue</a> &nbsp;·&nbsp; <a href="CONTRIBUTING.md">Contribute</a>
</p>
