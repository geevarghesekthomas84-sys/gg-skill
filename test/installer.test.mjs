import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { operate, ROOT, catalog } from '../src/installer.mjs';

function fixture(t) {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gg-test-')));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const target = path.join(base, 'project with spaces');
  fs.mkdirSync(target);
  return { base, target };
}
const skill = (target, name = 'gg-plan') => path.join(target, '.agents', 'skills', name, 'SKILL.md');
const install = target => operate({ command: 'install', target });
const statePath = target => path.join(target, '.gg', 'install-state.json');
const state = target => JSON.parse(fs.readFileSync(statePath(target), 'utf8'));

test('dry run describes installation without creating files', t => {
  const { target } = fixture(t);
  const result = operate({ command: 'install', target, dryRun: true, withAgents: true });
  assert.equal(result.actions.length, 5);
  assert.deepEqual(fs.readdirSync(target), []);
});

test('core installs four skills and repeated installation is idempotent', t => {
  const { target } = fixture(t);
  install(target);
  const before = fs.readFileSync(skill(target));
  assert.equal(Object.keys(state(target).files).length, 4);
  assert.ok(install(target).actions.every(a => a.action === 'unchanged'));
  assert.deepEqual(fs.readFileSync(skill(target)), before);
  assert.equal(operate({ command: 'doctor', target }).healthy, true);
  assert.equal(fs.existsSync(path.join(target, 'AGENTS.md')), false);
});

test('full profile is additive and uninstall removes owned content', t => {
  const { target } = fixture(t);
  install(target);
  operate({ command: 'install', target, profile: 'full', withAgents: true });
  assert.equal(Object.keys(state(target).files).length, catalog().profiles.full.length + 1);
  install(target);
  assert.equal(Object.keys(state(target).files).length, catalog().profiles.full.length + 1);
  fs.writeFileSync(path.join(target, 'notes.txt'), 'keep me');
  operate({ command: 'uninstall', target });
  assert.equal(fs.existsSync(skill(target)), false);
  assert.equal(fs.existsSync(path.join(target, 'AGENTS.md')), false);
  assert.equal(fs.existsSync(statePath(target)), false);
  assert.equal(fs.readFileSync(path.join(target, 'notes.txt'), 'utf8'), 'keep me');
});

test('preflight catches late conflicts before writing any skills', t => {
  const { target } = fixture(t);
  fs.writeFileSync(path.join(target, 'AGENTS.md'), 'user instructions');
  assert.throws(() => operate({ command: 'install', target, withAgents: true }), /Conflict/);
  assert.equal(fs.existsSync(skill(target)), false);
  assert.equal(fs.existsSync(statePath(target)), false);
});

test('unowned identical content is not adopted', t => {
  const { target } = fixture(t);
  fs.mkdirSync(path.dirname(skill(target)), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'skills', 'gg-plan', 'SKILL.md'), skill(target));
  assert.throws(() => install(target), /Conflict/);
  assert.equal(fs.existsSync(statePath(target)), false);
});

test('modified skills survive uninstall and remain in the ownership record', t => {
  const { target } = fixture(t);
  install(target);
  fs.appendFileSync(skill(target), '\nMy custom workflow.\n');
  assert.throws(() => install(target), /Conflict/);
  assert.equal(operate({ command: 'doctor', target }).healthy, false);
  const result = operate({ command: 'uninstall', target });
  assert.ok(result.actions.some(a => a.action === 'preserve'));
  assert.match(fs.readFileSync(skill(target), 'utf8'), /My custom workflow/);
  assert.equal(Object.keys(state(target).files).length, 1);
});

test('uninstall preview leaves content and ownership unchanged', t => {
  const { target } = fixture(t);
  install(target);
  const before = fs.readFileSync(statePath(target));
  operate({ command: 'uninstall', target, dryRun: true });
  assert.ok(fs.existsSync(skill(target)));
  assert.deepEqual(fs.readFileSync(statePath(target)), before);
});

test('doctor reports missing skills and reinstall repairs them', t => {
  const { target } = fixture(t);
  install(target);
  fs.unlinkSync(skill(target));
  assert.ok(operate({ command: 'doctor', target }).actions.some(a => a.action === 'missing'));
  install(target);
  assert.equal(operate({ command: 'doctor', target }).healthy, true);
});

test('an empty target is not considered a healthy installation', t => {
  const { target } = fixture(t);
  assert.equal(operate({ command: 'doctor', target }).healthy, false);
  operate({ command: 'uninstall', target });
  assert.deepEqual(fs.readdirSync(target), []);
});

test('malformed state and traversal entries are rejected without touching outside files', t => {
  const { target, base } = fixture(t);
  const outside = path.join(base, 'outside.txt');
  fs.writeFileSync(outside, 'untouched');
  fs.mkdirSync(path.join(target, '.gg'));
  fs.writeFileSync(statePath(target), '{');
  assert.throws(() => install(target), /Invalid gg state/);
  fs.writeFileSync(statePath(target), JSON.stringify({ schemaVersion: 1, files: { '../outside.txt': '0'.repeat(64) } }));
  assert.throws(() => operate({ command: 'uninstall', target }), /Invalid ownership/);
  assert.equal(fs.readFileSync(outside, 'utf8'), 'untouched');
});

test('linked directories are rejected before writing outside the project', t => {
  const { target, base } = fixture(t);
  const outside = path.join(base, 'outside');
  fs.mkdirSync(outside);
  fs.symlinkSync(outside, path.join(target, '.agents'), process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => install(target), /Symlink/);
  assert.deepEqual(fs.readdirSync(outside), []);
});

test('a linked target is rejected', t => {
  const { target, base } = fixture(t);
  const alias = path.join(base, 'alias');
  fs.symlinkSync(target, alias, process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => install(alias), /Symlink/);
});

test('hardlinked destination files are rejected', t => {
  const { target, base } = fixture(t);
  const outside = path.join(base, 'outside.md');
  fs.writeFileSync(outside, 'outside');
  fs.mkdirSync(path.dirname(skill(target)), { recursive: true });
  fs.linkSync(outside, skill(target));
  assert.throws(() => install(target), /unlinked regular file/);
  assert.equal(fs.readFileSync(outside, 'utf8'), 'outside');
});

test('updates replace unchanged owned skills from a new source', t => {
  const { target, base } = fixture(t);
  const source = path.join(base, 'source');
  fs.mkdirSync(source);
  fs.copyFileSync(path.join(ROOT, 'catalog.json'), path.join(source, 'catalog.json'));
  fs.cpSync(path.join(ROOT, 'skills'), path.join(source, 'skills'), { recursive: true });
  install(target);
  fs.appendFileSync(path.join(source, 'skills', 'gg-plan', 'SKILL.md'), '\nNew release.\n');
  const result = operate({ command: 'install', target, source });
  assert.equal(result.actions.find(a => a.path.includes('gg-plan')).action, 'update');
  assert.match(fs.readFileSync(skill(target), 'utf8'), /New release/);
  assert.equal(operate({ command: 'doctor', target }).healthy, true);
});

test('a synchronous write failure rolls back completed writes', t => {
  const { target } = fixture(t);
  const original = fs.writeFileSync;
  fs.writeFileSync = function (file, ...args) {
    if (String(file).endsWith(`${path.sep}gg-debug${path.sep}SKILL.md`)) throw new Error('Simulated disk failure');
    return original.call(this, file, ...args);
  };
  try { assert.throws(() => install(target), /rolled back/); }
  finally { fs.writeFileSync = original; }
  assert.equal(fs.existsSync(skill(target)), false);
  assert.equal(fs.existsSync(skill(target, 'gg-build')), false);
  assert.equal(fs.existsSync(statePath(target)), false);
});

test('CLI handles spaces, JSON, failures, and invalid options', t => {
  const { target } = fixture(t);
  const cli = (...args) => spawnSync(process.execPath, [path.join(ROOT, 'bin', 'gg.mjs'), ...args], { encoding: 'utf8' });
  for (const args of [['install'], ['install', '--target'], ['install', '--typo'], ['list', '--target', target], ['doctor', '--target', target, '--profile', 'core'], ['install', '--target', target, '--profile', 'wrong']]) {
    assert.equal(cli(...args).status, 1, args.join(' '));
  }
  assert.equal(cli('doctor', '--target', target).status, 1);
  const result = cli('install', '--target', target, '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).actions.length, 4);
  assert.equal(cli('doctor', '--target', target).status, 0);
});

test('all hosts install shared skills once and create the correct instructions', t => {
  const { target } = fixture(t);
  const result = operate({ command: 'install', target, host: 'all', profile: 'full', withInstructions: true });
  assert.equal(result.actions.length, catalog().profiles.full.length * 2 + 2);
  assert.deepEqual(state(target).owners['.agents/skills/gg-plan/SKILL.md'], ['antigravity', 'codex']);
  assert.deepEqual(state(target).owners['.claude/skills/gg-plan/SKILL.md'], ['claude']);
  assert.match(fs.readFileSync(path.join(target, 'CLAUDE.md'), 'utf8'), /\.claude\/skills\//);
  assert.match(fs.readFileSync(path.join(target, 'AGENTS.md'), 'utf8'), /\.agents\/skills\//);
  assert.equal(operate({ command: 'doctor', target, host: 'all' }).healthy, true);
  assert.ok(operate({ command: 'install', target, host: 'all', profile: 'full', withInstructions: true }).actions.every(a => a.action === 'unchanged'));
});

test('removing Codex retains Antigravity shared files and Claude files', t => {
  const { target } = fixture(t);
  operate({ command: 'install', target, host: 'all', withInstructions: true });
  operate({ command: 'uninstall', target, host: 'codex' });
  assert.ok(fs.existsSync(skill(target)));
  assert.deepEqual(state(target).owners['AGENTS.md'], ['antigravity']);
  assert.equal(operate({ command: 'doctor', target, host: 'codex' }).healthy, false);
  assert.equal(operate({ command: 'doctor', target, host: 'antigravity' }).healthy, true);
  assert.equal(operate({ command: 'doctor', target, host: 'claude' }).healthy, true);
  operate({ command: 'uninstall', target, host: 'antigravity' });
  assert.equal(fs.existsSync(skill(target)), false);
  assert.ok(fs.existsSync(path.join(target, '.claude/skills/gg-plan/SKILL.md')));
  operate({ command: 'uninstall', target, host: 'claude' });
  assert.equal(fs.existsSync(statePath(target)), false);
});

test('Codex and Antigravity can be installed separately into the same project', t => {
  const { target } = fixture(t);
  install(target);
  operate({ command: 'install', target, host: 'antigravity' });
  operate({ command: 'uninstall', target, host: 'antigravity' });
  assert.equal(operate({ command: 'doctor', target }).healthy, true);
  assert.deepEqual(state(target).owners['.agents/skills/gg-plan/SKILL.md'], ['codex']);
});

test('legacy v1 state migrates without losing ownership or modifying a dry run', t => {
  const { target } = fixture(t);
  install(target);
  const legacy = JSON.stringify({ schemaVersion: 1, files: state(target).files });
  fs.writeFileSync(statePath(target), legacy);
  operate({ command: 'install', target, host: 'antigravity', dryRun: true });
  assert.equal(fs.readFileSync(statePath(target), 'utf8'), legacy);
  operate({ command: 'install', target, host: 'antigravity' });
  assert.equal(state(target).schemaVersion, 2);
  assert.deepEqual(state(target).owners['.agents/skills/gg-plan/SKILL.md'], ['antigravity', 'codex']);
});

test('cross-host late conflicts prevent writes to every host', t => {
  const { target } = fixture(t);
  fs.writeFileSync(path.join(target, 'CLAUDE.md'), 'user guidance');
  assert.throws(() => operate({ command: 'install', target, host: 'all', withInstructions: true }), /Conflict/);
  assert.deepEqual(fs.readdirSync(target), ['CLAUDE.md']);
});

test('all-host doctor detects an unregistered host despite a shared skill directory', t => {
  const { target } = fixture(t);
  install(target);
  const result = operate({ command: 'doctor', target, host: 'all' });
  assert.equal(result.healthy, false);
  assert.deepEqual(result.actions.filter(a => a.action === 'not-installed').map(a => a.path), ['antigravity', 'claude']);
});

test('modified shared skills survive the last owner uninstall', t => {
  const { target } = fixture(t);
  operate({ command: 'install', target, host: 'all' });
  fs.appendFileSync(skill(target), '\ncustom');
  operate({ command: 'uninstall', target, host: 'codex' });
  operate({ command: 'uninstall', target, host: 'all' });
  assert.match(fs.readFileSync(skill(target), 'utf8'), /custom/);
  assert.deepEqual(state(target).owners['.agents/skills/gg-plan/SKILL.md'], ['antigravity']);
});

test('invalid hosts and mismatched ownership are rejected', t => {
  const { target } = fixture(t);
  assert.throws(() => operate({ command: 'install', target, host: '../escape' }), /Unknown host/);
  install(target);
  const invalid = state(target);
  invalid.owners['.agents/skills/gg-plan/SKILL.md'] = ['claude'];
  fs.writeFileSync(statePath(target), JSON.stringify(invalid));
  assert.throws(() => operate({ command: 'uninstall', target, host: 'all' }), /Invalid host ownership/);
});

test('host CLI flags install Claude skills and select only that host', t => {
  const { target } = fixture(t);
  const cli = (...args) => spawnSync(process.execPath, [path.join(ROOT, 'bin', 'gg.mjs'), ...args], { encoding: 'utf8' });
  const result = cli('install', '--target', target, '--host', 'claude', '--with-instructions', '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).hosts, ['claude']);
  assert.equal(fs.existsSync(skill(target)), false);
  assert.ok(fs.existsSync(path.join(target, 'CLAUDE.md')));
  assert.equal(cli('doctor', '--target', target, '--host', 'claude').status, 0);
  assert.equal(cli('doctor', '--target', target, '--host', 'all').status, 1);
  assert.equal(cli('install', '--target', target, '--host', 'bad').status, 1);
  assert.equal(cli('doctor', '--target', target, '--with-instructions').status, 1);
});

test('a domain profile installs only its topics plus core', t => {
  const { target } = fixture(t);
  const result = operate({ command: 'install', target, profile: 'security', host: 'codex' });
  assert.equal(result.actions.length, catalog().profiles.security.length);
  assert.ok(fs.existsSync(skill(target, 'gg-plan')));
  assert.ok(fs.existsSync(skill(target, 'gg-authorization-review')));
  assert.equal(fs.existsSync(skill(target, 'gg-pagination-test')), false);
  assert.equal(operate({ command: 'doctor', target }).healthy, true);
});
