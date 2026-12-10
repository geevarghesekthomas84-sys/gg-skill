import fs from 'node:fs';
import path from 'node:path';
import { ROOT, catalog } from './installer.mjs';

export function searchSkills(query, { profile = 'full', limit = 20, source = ROOT } = {}) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) throw new Error('Search requires at least one word');
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new Error('--limit must be an integer from 1 to 100');
  const { profiles } = catalog(source);
  if (!Object.hasOwn(profiles, profile)) throw new Error(`Unknown profile: ${profile}`);

  const matches = [];
  for (const name of profiles[profile]) {
    const file = path.join(source, 'skills', name, 'SKILL.md');
    const content = fs.readFileSync(file, 'utf8');
    const description = content.match(/^description: (.+)$/m)?.[1];
    if (!description) throw new Error(`Missing description: ${name}`);
    const nameText = name.slice(3).replaceAll('-', ' ').toLowerCase();
    const descriptionText = description.toLowerCase();
    const contentText = content.toLowerCase();
    if (!words.every(word => contentText.includes(word))) continue;
    const phrase = words.join(' ');
    const score = (nameText === phrase ? 100 : 0) + (nameText.includes(phrase) ? 30 : 0)
      + words.reduce((total, word) => total + (nameText.includes(word) ? 10 : 0) + (descriptionText.includes(word) ? 2 : 0) + (contentText.includes(word) ? 1 : 0), 0);
    matches.push({ name, description, score });
  }
  return matches.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)).slice(0, limit)
    .map(({ name, description }) => ({ name, description }));
}
