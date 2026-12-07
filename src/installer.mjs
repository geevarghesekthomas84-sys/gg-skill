import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { HOSTS, selectHosts, supportsPath } from './hosts.mjs';

export const ROOT = fileURLToPath(new URL('../', import.meta.url));
const STATE = '.gg/install-state.json';
const digest = data => createHash('sha256').update(data).digest('hex');
const exists = file => { try { return fs.lstatSync(file); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };

// Reject links at every existing component, including a linked target directory.
// realpath alone would quietly accept a link pointing outside the requested tree.
function checked(root, relative = '') {
  const full = path.resolve(root, relative);
  const rel = path.relative(root, full);
  if (rel.startsWith(`..${path.sep}`) || rel === '..' || path.isAbsolute(rel)) throw new Error('Path escapes target');
  const parsed = path.parse(full);
  let cursor = parsed.root;
  const parts = full.slice(parsed.root.length).split(path.sep).filter(Boolean);
  for (const [i, part] of parts.entries()) {
    cursor = path.join(cursor, part);
    const stat = exists(cursor);
    if (stat?.isSymbolicLink()) throw new Error(`Symlink/junction is not supported: ${cursor}`);
    if (stat && i < parts.length - 1 && !stat.isDirectory()) throw new Error(`Not a directory: ${cursor}`);
  }
  return full;
}

function read(root, relative) {
  const file = checked(root, relative);
  const stat = exists(file);
  if (!stat) return null;
  if (!stat.isFile() || stat.nlink > 1) throw new Error(`Expected an unlinked regular file: ${file}`);
  return fs.readFileSync(file);
}

function allowed(relative) {
  return ['AGENTS.md', 'CLAUDE.md'].includes(relative) || /^\.(agents|claude)\/skills\/gg-[a-z0-9-]+\/SKILL\.md$/.test(relative);
}

function stateFor(root) {
  const bytes = read(root, STATE);
  if (!bytes) return { schemaVersion: 2, files: {}, owners: {} };
  let state;
  try { state = JSON.parse(bytes); } catch { throw new Error('Invalid gg state JSON; no files changed'); }
  if (![1, 2].includes(state.schemaVersion) || !state.files || Array.isArray(state.files) || typeof state.files !== 'object') throw new Error('Unsupported gg state');
  for (const [relative, hash] of Object.entries(state.files)) {
    if (!allowed(relative) || typeof hash !== 'string' || !/^[a-f0-9]{64}$/.test(hash)) throw new Error(`Invalid ownership entry: ${relative}`);
  }
  if (state.schemaVersion === 1) {
    if (Object.keys(state.files).some(relative => !supportsPath('codex', relative))) throw new Error('Invalid legacy ownership entry');
    state = { schemaVersion: 2, files: state.files, owners: Object.fromEntries(Object.keys(state.files).map(relative => [relative, ['codex']])) };
  }
  if (!state.owners || typeof state.owners !== 'object' || Array.isArray(state.owners) || Object.keys(state.owners).length !== Object.keys(state.files).length) throw new Error('Invalid host ownership');
  for (const relative of Object.keys(state.files)) {
    const owners = state.owners[relative];
    if (!Array.isArray(owners) || !owners.length || new Set(owners).size !== owners.length || owners.some(host => !Object.hasOwn(HOSTS, host) || !supportsPath(host, relative))) throw new Error(`Invalid host ownership: ${relative}`);
  }
  return state;
}

export function catalog(source = ROOT) {
  const data = JSON.parse(fs.readFileSync(path.join(source, 'catalog.json'), 'utf8'));
  if (data.schemaVersion !== 1 || !data.profiles || typeof data.profiles !== 'object') throw new Error('Invalid catalog');
  for (const skills of Object.values(data.profiles)) {
    if (!Array.isArray(skills) || new Set(skills).size !== skills.length || skills.some(s => typeof s !== 'string' || !/^gg-[a-z0-9-]+$/.test(s))) throw new Error('Invalid catalog skill list');
  }
  return data;
}

export function operate({ command, target, profile = 'core', host = 'codex', withAgents = false, withInstructions = false, dryRun = false, source = ROOT }) {
  if (!['install', 'uninstall', 'doctor'].includes(command)) throw new Error('Unknown operation');
  const hosts = selectHosts(host);
  if (!target) throw new Error('An explicit --target directory is required');
  const root = path.resolve(target);
  checked(root);
  if (!exists(root)?.isDirectory()) throw new Error('Target must be an existing directory');
  if (root === path.parse(root).root) throw new Error('A filesystem root cannot be the target');
  const state = stateFor(root);
  const next = { schemaVersion: 2, files: { ...state.files }, owners: structuredClone(state.owners) };
  const actions = [];
  const mutations = [];
  const add = (relative, bytes, owners) => {
    const current = read(root, relative);
    const owned = state.files[relative];
    if (current && (!owned || digest(current) !== owned)) throw new Error(`Conflict: ${relative} is unowned or locally modified; no files changed`);
    next.files[relative] = digest(bytes);
    next.owners[relative] = [...new Set([...(next.owners[relative] ?? []), ...owners])].sort();
    const action = current?.equals(bytes) ? 'unchanged' : current ? 'update' : 'create';
    actions.push({ action, path: relative });
    if (action !== 'unchanged') mutations.push({ relative, before: current, after: bytes });
  };

  if (command === 'install') {
    const { profiles } = catalog(source);
    if (!Object.hasOwn(profiles, profile)) throw new Error(`Unknown profile: ${profile}`);
    const desired = new Map();
    const queue = (relative, bytes, owner) => {
      if (!desired.has(relative)) desired.set(relative, { bytes, owners: [] });
      desired.get(relative).owners.push(owner);
    };
    for (const selected of hosts) {
      const config = HOSTS[selected];
      for (const skill of profiles[profile]) {
        queue(`${config.skills}/${skill}/SKILL.md`, fs.readFileSync(path.join(source, 'skills', skill, 'SKILL.md')), selected);
      }
      if (withAgents || withInstructions) {
        const template = fs.readFileSync(path.join(source, 'templates', 'AGENTS.md'), 'utf8');
        queue(config.instructions, Buffer.from(template.replaceAll('.agents/skills/', `${config.skills}/`)), selected);
      }
    }
    for (const [relative, { bytes, owners }] of desired) add(relative, bytes, owners);
  } else {
    if (command === 'doctor') {
      for (const selected of hosts) {
        if (!Object.values(state.owners).some(owners => owners.includes(selected))) actions.push({ action: 'not-installed', path: selected });
      }
    }
    for (const [relative, hash] of Object.entries(state.files)) {
      if (!state.owners[relative].some(owner => hosts.includes(owner))) continue;
      const current = read(root, relative);
      const status = !current ? 'missing' : digest(current) === hash ? 'ok' : 'modified';
      if (command === 'doctor') actions.push({ action: status, path: relative });
      else if (state.owners[relative].some(owner => !hosts.includes(owner))) {
        next.owners[relative] = state.owners[relative].filter(owner => !hosts.includes(owner));
        actions.push({ action: 'shared', path: relative });
      } else if (status === 'modified') actions.push({ action: 'preserve', path: relative });
      else {
        actions.push({ action: current ? 'remove' : 'forget', path: relative });
        delete next.files[relative];
        delete next.owners[relative];
        if (current) mutations.push({ relative, before: current, after: null });
      }
    }
  }

  // All paths and conflicts are checked before the first write. State is written
  // last; synchronous failures roll back completed writes. Empty folders may remain.
  if (!dryRun && command !== 'doctor') {
    const previousState = read(root, STATE);
    const stateBytes = Object.keys(next.files).length ? Buffer.from(`${JSON.stringify(next, null, 2)}\n`) : null;
    if (stateBytes || previousState) mutations.push({ relative: STATE, before: previousState, after: stateBytes });
    const applied = [];
    try {
      for (const mutation of mutations) {
        const file = checked(root, mutation.relative);
        const current = read(root, mutation.relative);
        if (!(current === null && mutation.before === null) && !current?.equals(mutation.before ?? Buffer.alloc(0))) throw new Error(`Concurrent change: ${mutation.relative}`);
        if (mutation.after === null) fs.unlinkSync(file);
        else {
          fs.mkdirSync(path.dirname(file), { recursive: true });
          // Register before writing so a partial write is restored on failure.
          applied.push(mutation);
          fs.writeFileSync(file, mutation.after, { flag: current ? 'w' : 'wx' });
          continue;
        }
        applied.push(mutation);
      }
    } catch (error) {
      const failures = [];
      for (const mutation of applied.reverse()) {
        try {
          const file = checked(root, mutation.relative);
          if (mutation.before) fs.writeFileSync(file, mutation.before);
          else if (exists(file)) fs.unlinkSync(file);
        } catch (rollbackError) { failures.push(rollbackError.message); }
      }
      throw new Error(`${error.message}${failures.length ? `; rollback errors: ${failures.join('; ')}` : '; completed writes rolled back'}`);
    }
  }
  return { command, target: root, hosts, dryRun, actions, healthy: command !== 'doctor' || (actions.length > 0 && actions.every(a => a.action === 'ok')) };
}
