import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = fs.readFileSync(path.join(root, 'catalog/topics.tsv'), 'utf8').trim().split(/\r?\n/);
const columns = source.shift().split('\t');
const topics = source.map((line, index) => {
  const cells = line.split('\t');
  if (cells.length !== columns.length) throw new Error(`Invalid topic line ${index + 2}`);
  return Object.fromEntries(columns.map((key, i) => [key, cells[i]]));
});
if (topics.length < 167) throw new Error('At least 167 topics are required for 1,000+ skills');
for (const field of ['slug', 'focus', 'invariant', 'check']) {
  if (new Set(topics.map(topic => topic[field])).size !== topics.length) {
    throw new Error(`Duplicate topic ${field}`);
  }
}
for (const [index, topic] of topics.entries()) {
  if (!/^[a-z][a-z0-9-]*$/.test(topic.domain) || !/^[a-z][a-z0-9-]*$/.test(topic.slug)) {
    throw new Error(`Invalid domain or slug on topic line ${index + 2}`);
  }
  if (['focus', 'invariant', 'check'].some(field => !topic[field]?.trim())) {
    throw new Error(`Incomplete topic line ${index + 2}`);
  }
}

const modes = {
  plan: {
    purpose: 'Plan',
    description: 'Use when the user requests a design or implementation plan for',
    body: t => `Inspect the existing entry points, contracts, and tests for ${t.focus}. Identify the current behavior and the smallest boundary that can own the change. Map affected callers and stored data before choosing an interface.\n\nDesign for this invariant: ${t.invariant}. Explain any compatibility or migration work. Give ordered implementation steps and acceptance criteria that include ${t.check}. A planning-only request ends with a plan; do not edit code unless implementation was also requested.`
  },
  build: {
    purpose: 'Build',
    description: 'Use when implementing a requested change to',
    body: t => `Trace the current path for ${t.focus} from input to observable result. Preserve neighboring contracts and unrelated user edits. Implement a complete, narrow change while maintaining this invariant: ${t.invariant}.\n\nCover the relevant normal and failure paths, including ${t.check}. Add a regression check at the layer that observes the behavior. Run focused project checks and inspect the final diff. Report what changed, what passed, and what was not exercised. Do not publish or deploy unless requested.`
  },
  debug: {
    purpose: 'Debug',
    description: 'Use when diagnosing an error or regression in',
    body: t => `Capture expected and actual behavior for ${t.focus}. Reproduce the failure with the smallest safe case, then follow the value or state to the first incorrect boundary. Distinguish root cause from downstream symptoms.\n\nTest hypotheses against this invariant: ${t.invariant}. Include ${t.check} in the reproducer when relevant. If the user asked only for diagnosis, report evidence and a correction direction. If they asked for a fix, make the narrow change and rerun the reproducer and neighboring behavior.`
  },
  review: {
    purpose: 'Review',
    description: 'Use for a read-only code review of changes to',
    body: t => `Establish the diff base and trace changed code for ${t.focus} through callers and tests. Look for a concrete input or state that violates this invariant: ${t.invariant}. Verify that existing guards do not already handle it.\n\nPrioritize findings that affect ${t.check}. Give each finding a location, trigger, consequence, and correction direction. Separate confirmed issues from uncertainty. If none are found, state the coverage limits. Do not modify files or post review comments on a review-only request.`
  },
  test: {
    purpose: 'Test',
    description: 'Use when adding or evaluating automated tests for',
    body: t => `Identify the public behavior of ${t.focus} and the project's actual test runner. Build cases that can fail when this invariant breaks: ${t.invariant}. Include ${t.check}, a normal case, and a relevant failure boundary.\n\nUse fixtures that isolate external state. Assert observable results rather than private call order. When fixing a regression, confirm the test detects the prior behavior where practical. Run the new tests and related suite; report results and untested environments.`
  },
  docs: {
    purpose: 'Document',
    description: 'Use when writing or updating documentation for',
    body: t => `Identify the reader and the task they need to complete with ${t.focus}. Verify terminology, commands, defaults, and failure behavior against the implementation. Explain this important constraint in reader-facing language: ${t.invariant}.\n\nProvide a minimal example and a troubleshooting case covering ${t.check}. Link existing project references rather than duplicating whole manuals. Test harmless examples when possible and mark any runtime behavior you could not verify. Update the established documentation location.`
  }
};

const existing = ['gg-plan', 'gg-build', 'gg-debug', 'gg-review', 'gg-test', 'gg-security', 'gg-docs', 'gg-handoff'];
const names = [];
for (const topic of topics) {
  for (const [mode, instruction] of Object.entries(modes)) {
    const name = `gg-${topic.slug}-${mode}`;
    names.push(name);
    const content = `---\nname: ${name}\ndescription: ${instruction.description} ${topic.focus}.\n---\n\n# ${instruction.purpose} ${topic.focus}\n\n${instruction.body(topic)}\n`;
    const file = path.join(root, 'skills', name, 'SKILL.md');
    if (process.argv.includes('--check')) {
      if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content) throw new Error(`Generated skill drift: ${name}`);
    } else {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content);
    }
  }
}
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
catalog.profiles.full = [...existing, ...names];
for (const domain of [...new Set(topics.map(topic => topic.domain))].sort()) {
  catalog.profiles[domain] = [
    ...catalog.profiles.core,
    ...topics.filter(topic => topic.domain === domain).flatMap(topic =>
      Object.keys(modes).map(mode => `gg-${topic.slug}-${mode}`))
  ];
}
const serialized = `${JSON.stringify(catalog, null, 2)}\n`;
if (process.argv.includes('--check')) {
  if (fs.readFileSync(path.join(root, 'catalog.json'), 'utf8') !== serialized) throw new Error('Catalog drift');
} else fs.writeFileSync(path.join(root, 'catalog.json'), serialized);
console.log(`Verified ${names.length + existing.length} skills (${topics.length} topics × ${Object.keys(modes).length} workflows + ${existing.length} core).`);
