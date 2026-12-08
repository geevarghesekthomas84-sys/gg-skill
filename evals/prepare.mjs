import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { operate } from '../src/installer.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const [name, host] = process.argv.slice(2);
if (!['scoreboard', 'tenant-access'].includes(name) || !['codex', 'claude', 'antigravity'].includes(host)) {
  console.error('Usage: node evals/prepare.mjs scoreboard|tenant-access codex|claude|antigravity');
  process.exit(1);
}
const workRoot = path.join(root, '.eval-tmp');
fs.mkdirSync(workRoot, { recursive: true });
const target = fs.mkdtempSync(path.join(workRoot, `${name}-${host}-`));
fs.cpSync(path.join(root, 'evals', 'cases', name), target, { recursive: true });
operate({ command: 'install', target, host, profile: name === 'scoreboard' ? 'core' : 'security' });
console.log(target);
