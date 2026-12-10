#!/usr/bin/env node
import { operate, catalog } from '../src/installer.mjs';
import { HOSTS } from '../src/hosts.mjs';
import { searchSkills } from '../src/search.mjs';

const help = `gg — engineering workflows for Codex, Antigravity, and Claude Code

node bin/gg.mjs list
node bin/gg.mjs search <words> [--profile core|full|domain] [--limit 1..100] [--json]
node bin/gg.mjs install --target <project> [--host codex|antigravity|claude|all] [--profile core|full|domain] [--with-instructions] [--dry-run] [--json]
node bin/gg.mjs doctor --target <project> [--host codex|antigravity|claude|all] [--json]
node bin/gg.mjs uninstall --target <project> [--host codex|antigravity|claude|all] [--dry-run] [--json]

core is the default. Use list for domain profiles. Installs are additive; switching profiles does not remove installed skills.
codex is the default host. all selects all three hosts.
--with-instructions adds AGENTS.md / CLAUDE.md for the selected hosts.
--with-agents remains an alias for --with-instructions.
Uninstall preserves modified files and leaves empty directories in place.
`;

try {
  const args = process.argv.slice(2);
  if (!args.length || (args.length === 1 && ['--help', '-h'].includes(args[0]))) {
    console.log(help);
  } else {
    const command = args.shift();
    if (!['list', 'search', 'install', 'doctor', 'uninstall'].includes(command)) throw new Error(`Unknown command: ${command}`);
    const options = { command };
    const seen = new Set();
    const query = [];
    for (let i = 0; i < args.length; i++) {
      const flag = args[i];
      if (command === 'search' && !flag.startsWith('--')) { query.push(flag); continue; }
      if (seen.has(flag)) throw new Error(`Duplicate option: ${flag}`);
      seen.add(flag);
      if (flag === '--target' || flag === '--profile' || flag === '--host' || flag === '--limit') {
        if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`Missing value for ${flag}`);
        options[flag.slice(2)] = args[++i];
      } else if (flag === '--dry-run') options.dryRun = true;
      else if (flag === '--with-agents') options.withAgents = true;
      else if (flag === '--with-instructions') options.withInstructions = true;
      else if (flag === '--json') options.json = true;
      else throw new Error(`Unknown option: ${flag}`);
    }
    if (!['install', 'search'].includes(command) && seen.has('--profile')) throw new Error('--profile is install- or search-only');
    if (command !== 'install' && (seen.has('--with-agents') || seen.has('--with-instructions'))) throw new Error('instruction flags are install-only');
    if (command === 'list' && [...seen].some(f => f !== '--json')) throw new Error('list accepts only --json');
    if (command !== 'search' && seen.has('--limit')) throw new Error('--limit is search-only');
    if (command === 'search' && [...seen].some(f => !['--profile', '--limit', '--json'].includes(f))) throw new Error('search accepts only --profile, --limit, and --json');
    if (command === 'doctor' && options.dryRun) throw new Error('doctor is already read-only');
    if (command === 'list') {
      const data = catalog();
      console.log(options.json ? JSON.stringify(data, null, 2) : Object.entries(data.profiles).map(([p, s]) => `${p.padEnd(14)} ${String(s.length).padStart(3)} skills`).join('\n'));
    } else if (command === 'search') {
      const results = searchSkills(query.join(' '), { profile: options.profile, limit: options.limit === undefined ? undefined : Number(options.limit) });
      console.log(options.json ? JSON.stringify(results, null, 2) : results.length
        ? results.map(({ name, description }) => `${name}\n  ${description}`).join('\n')
        : 'No matching skills. Try a broader term or another profile.');
    } else {
      const result = operate(options);
      if (options.json) console.log(JSON.stringify(result, null, 2));
      else {
        console.log(`${options.dryRun ? 'Preview: ' : ''}${command} → ${result.target}`);
        for (const a of result.actions) console.log(`  ${a.action.padEnd(10)} ${a.path}`);
        if (!result.actions.length) console.log('  No managed gg files found.');
        if (command === 'install' && !options.dryRun) {
          for (const host of result.hosts) console.log(`${HOSTS[host].label}: ${HOSTS[host].prompt}`);
          console.log('Open the target project in your IDE. Reload the agent session if skills do not appear.');
        }
      }
      if (!result.healthy) process.exitCode = 1;
    }
  }
} catch (error) {
  console.error(`gg: ${error.message}`);
  process.exitCode = 1;
}
