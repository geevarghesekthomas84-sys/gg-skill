import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { searchSkills } from '../src/search.mjs';

const cli = fileURLToPath(new URL('../bin/gg.mjs', import.meta.url));

test('search ranks the requested workflow and filters to a domain', () => {
  const matches = searchSkills('authorization review', { profile: 'security', limit: 3 });
  assert.equal(matches[0].name, 'gg-authorization-review');
  assert.ok(matches.every(({ name }) => name.startsWith('gg-')));
  assert.ok(matches.every(({ description }) => description.length > 20));
  assert.ok(searchSkills('tenant', { profile: 'architecture' }).some(({ name }) => name === 'gg-multi-tenancy-review'));
});

test('search CLI returns usable JSON and rejects malformed requests', () => {
  const run = (...args) => spawnSync(process.execPath, [cli, 'search', ...args], { encoding: 'utf8' });
  const result = run('authorization', 'review', '--profile', 'security', '--limit', '1', '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout)[0].name, 'gg-authorization-review');
  for (const args of [[], ['authorization', '--limit', '0'], ['authorization', '--limit', 'NaN'], ['authorization', '--profile', 'unknown'], ['authorization', '--target', '.']]) {
    assert.equal(run(...args).status, 1, args.join(' '));
  }
});
