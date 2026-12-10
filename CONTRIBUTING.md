# Contributing to gg-skill

For code changes, explain the problem and test the observable behavior. Run
`node scripts/validate.mjs` and `node --test` before submitting a pull request.
There are no runtime or development dependencies to install.

For a new workflow, create `skills/gg-your-name/SKILL.md` with `name` and
`description` frontmatter, then add it to `catalog.json`. Keep descriptions specific
enough that unrelated requests do not trigger the workflow. Include only guidance
that improves decisions; avoid copying general coding manuals into skills.
Check how users will find it with `node bin/gg.mjs search <task words>`.

The 1,032 topic workflows are generated from 172 records in `catalog/topics.tsv` and
six task modes in `scripts/build-catalog.mjs`. Edit those sources and run
`npm run generate` before validation. The eight original workflows remain hand-written.
Domain profiles are generated from each topic's `domain` field and include core.
Each skill must explain its purpose, decision criteria, actionable steps, and
completion evidence. Keep topic constraints concrete; length alone is not quality.

The installer currently supports instruction-only skills containing `SKILL.md`.
Adding scripts, references, or UI metadata requires extending its file ownership
and validation logic with preservation tests. Native plugin distribution already
points at the complete canonical skills directory.

Use one concrete example request to evaluate a workflow and report how it behaved.
Metadata validation alone does not establish usefulness. Do not add universal
approval steps for routine actions that the user has already authorized.

Keep version numbers aligned in package.json and both plugin manifests. Do not
automatically install, enable, or trust new integrations as part of a documentation
or workflow-only change.

Host adapters live in `src/hosts.mjs`. When changing discovery paths, cite the host's
current documentation and add lifecycle tests. Codex and Antigravity share files;
uninstall must release one host's ownership without deleting another host's files.
New state schemas must safely read older supported installations.
