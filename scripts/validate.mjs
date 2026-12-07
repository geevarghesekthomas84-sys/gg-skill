import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, catalog } from '../src/installer.mjs';

const { profiles } = catalog();
const all = profiles.full;
assert.ok(all?.length, 'full profile must contain skills');
assert.ok(profiles.core?.every(name => all.includes(name)), 'core must be a subset of full');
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
  console.log(`OK ${name}`);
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
console.log('Catalog, plugin references, versions, and skill metadata are valid.');
