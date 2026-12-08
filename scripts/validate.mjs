import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, catalog } from '../src/installer.mjs';

const { profiles } = catalog();
const all = profiles.full;
assert.ok(all?.length, 'full profile must contain skills');
assert.equal(all.length, 1040, 'full profile must contain exactly 1,040 skills');
assert.equal(new Set(all).size, all.length, 'skill names must be unique');
assert.ok(profiles.core?.every(name => all.includes(name)), 'core must be a subset of full');
for (const [profile, names] of Object.entries(profiles)) {
  assert.ok(Array.isArray(names) && names.length > 0, `${profile} must contain skills`);
  assert.equal(new Set(names).size, names.length, `${profile} has duplicate skills`);
  assert.ok(names.every(name => all.includes(name)), `${profile} includes unknown skills`);
}
const folders = fs.readdirSync(path.join(ROOT, 'skills'), { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort();
assert.deepEqual(folders, [...all].sort(), 'full must include every skill exactly once');
for (const name of all) {
  const text = fs.readFileSync(path.join(ROOT, 'skills', name, 'SKILL.md'), 'utf8').replaceAll('\r\n', '\n');
  // This repository intentionally uses a minimal, two-field frontmatter format.
  const metadata = text.match(/^---\nname: ([a-z0-9-]+)\ndescription: ([^\n]+)\n---\n([\s\S]+)$/);
  assert.ok(metadata, `Invalid frontmatter: ${name}`);
  assert.equal(metadata[1], name);
  assert.ok(name.length < 64 && !name.includes('--'));
  assert.ok(metadata[2].length <= 1024 && !/[<>]|\[TODO/.test(metadata[2]));
  assert.ok(metadata[3].trim().length > 0);
  for (const heading of ['What this skill does', 'How to think', 'Workflow', 'Done when']) {
    assert.ok(metadata[3].includes(`## ${heading}\n`), `${name} is missing ${heading}`);
  }
  assert.ok((metadata[3].match(/^\d+\. /gm) ?? []).length >= 4, `${name} needs an actionable flow`);
  assert.ok(metadata[3].trim().split(/\s+/).length >= 110, `${name} needs substantive guidance`);
}
const json = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const pkg = json('package.json');
const plugin = json('.codex-plugin/plugin.json');
const marketplace = json('.agents/plugins/marketplace.json');
assert.equal(plugin.version, pkg.version);
assert.equal(marketplace.plugins[0].version, pkg.version);
assert.equal(plugin.name, marketplace.plugins[0].name);
assert.equal(plugin.skills, './skills/');
assert.equal(marketplace.plugins[0].source.path, './');
assert.ok(fs.existsSync(path.join(ROOT, 'templates', 'AGENTS.md')));
console.log(`${all.length} skills, catalog, plugin references, versions, and metadata are valid.`);
