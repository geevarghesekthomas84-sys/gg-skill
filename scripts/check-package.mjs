import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { catalog } from '../src/installer.mjs';
import pkg from '../package.json' with { type: 'json' };

const root = fileURLToPath(new URL('../', import.meta.url));
const windows = process.platform === 'win32';
const command = windows ? 'cmd.exe' : 'npm';
const args = windows
  ? ['/d', '/s', '/c', 'npm pack --dry-run --json --ignore-scripts']
  : ['pack', '--dry-run', '--json', '--ignore-scripts'];
const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
if (result.error) throw result.error;
assert.equal(result.status, 0, result.stderr);
const archive = JSON.parse(result.stdout)[0];
assert.equal(archive.name, pkg.name);
assert.equal(archive.version, pkg.version);
assert.ok(archive.size < 256 * 1024 * 1024, 'GitHub npm archive limit exceeded');
const files = new Set(archive.files.map(file => file.path));
for (const required of ['assets/readme-hero.svg', 'bin/gg.mjs', 'src/installer.mjs', 'src/hosts.mjs', 'src/search.mjs', 'catalog.json', 'templates/AGENTS.md']) {
  assert.ok(files.has(required), `Missing package file: ${required}`);
}
for (const skill of catalog().profiles.full) {
  assert.ok(files.has(`skills/${skill}/SKILL.md`), `Missing packaged skill: ${skill}`);
}
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
assert.match(readme, /<img src="https:\/\/raw\.githubusercontent\.com\/[^\"]+\/assets\/readme-hero\.svg"/, 'Package README image must use an absolute URL');
for (const file of files) {
  assert.ok(!/^(test|evals|\.github|\.gg|\.eval-tmp)\//.test(file), `Unexpected package file: ${file}`);
}
console.log(`Package archive is valid: ${archive.files.length} files, ${archive.size} compressed bytes.`);
