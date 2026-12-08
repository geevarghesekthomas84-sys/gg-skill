# Use gg-skill in your IDE

Run commands from the gg-skill checkout, using the existing project folder as the target.
Install all eight workflows for every host:

```powershell
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full --dry-run
node bin/gg.mjs install --target "C:\projects\my-app" --host all --profile full
node bin/gg.mjs doctor --target "C:\projects\my-app" --host all
```

Replace the path with your project. For one IDE, replace `all` with `codex`,
`antigravity`, or `claude`. Add `--with-instructions` only if you want the optional
project instructions. An existing unowned instruction file causes a preflight
conflict; merge the template manually or install skills without that option.

## Codex IDE integration

Open the target project as the workspace and start an agent conversation. Invoke
`$gg-plan` with a small planning-only task. The skill should produce a plan based
on local files. Codex discovers the `.agents/skills/` layout used by this installer.
Reload the session if discovery is stale. A pre-existing gg native plugin may
produce duplicate names; use one distribution method per project.

## Antigravity IDE

Open the target project. In the agent side panel, inspect **Customizations** for
the installed skills. Ask: “Use the gg-plan skill to plan this change without
editing files.” Current documentation uses `.agents/skills/`, with legacy
`.agent/skills/` compatibility. gg uses the current shared directory, so it does
not maintain a second legacy copy.

## Claude Code IDE integration

Open the target project with Claude Code's IDE integration and start a session.
Invoke `/gg-plan` with a planning task. Skills are installed at
`.claude/skills/`, and optional instructions are written to `CLAUDE.md`.
This adapter is for local Claude Code integrations, not a skill upload to
claude.ai, Cowork, or a browser chat.

## Smoke check and troubleshooting

1. Run gg doctor with the intended `--host`. It checks hashes and registration.
2. Open that exact target as the IDE workspace; launching in the gg source folder
   does not install skills into an unrelated project.
3. Verify `gg-plan` appears in the host's skill/customization list, or ask the
   agent to identify its source path. Do not accept a guessed path as discovery.
4. Invoke a planning-only task and verify a plan is returned without implementation.
5. If files are present but discovery fails, reload the session, check workspace
   trust and managed settings, and compare the client version with its own docs.

The installer and its filesystem tests run locally without launching any IDE.
They establish correct file layout and preservation, not authenticated runtime
compatibility in every client. Native plugin packaging currently targets Codex;
Antigravity and Claude use the project installer in this release. No new hooks,
MCP servers, model settings, or permissions are configured.

## Sources

Paths and invocation guidance checked against official documentation:

- [Codex skills](https://developers.openai.com/codex/skills/)
- [Codex project instructions](https://developers.openai.com/codex/guides/agents-md/)
- [Antigravity skills and IDE locations](https://antigravity.google/docs/skills/)
- [Antigravity project rules](https://antigravity.google/docs/rules/)
- [Claude Code skills](https://code.claude.com/docs/en/skills)
- [Claude Code project instructions](https://code.claude.com/docs/en/memory)
