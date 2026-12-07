export const HOSTS = Object.freeze({
  codex: { label: 'Codex', skills: '.agents/skills', instructions: 'AGENTS.md', prompt: 'Use $gg-plan to plan a change.' },
  antigravity: { label: 'Antigravity', skills: '.agents/skills', instructions: 'AGENTS.md', prompt: 'Use the gg-plan skill to plan a change.' },
  claude: { label: 'Claude Code', skills: '.claude/skills', instructions: 'CLAUDE.md', prompt: 'Use /gg-plan to plan a change.' }
});

export function selectHosts(host = 'codex') {
  if (host === 'all') return Object.keys(HOSTS);
  if (!Object.hasOwn(HOSTS, host)) throw new Error(`Unknown host: ${host}. Choose codex, antigravity, claude, or all.`);
  return [host];
}

export function supportsPath(host, relative) {
  const config = HOSTS[host];
  return config && (relative === config.instructions || relative.startsWith(`${config.skills}/`));
}
