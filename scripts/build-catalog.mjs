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

const domainLens = {
  frontend: 'Follow the interaction from user input through state changes to rendered feedback. Consider keyboard access and narrow screens where they affect this flow.',
  api: 'Follow the request from parsing through authorization and side effects to the response contract. Account for retries and old clients where relevant.',
  data: 'Trace the source of truth, transaction boundary, and readers of derived data. Consider partial failure and migration compatibility.',
  security: 'Identify the trusted actor, untrusted input, protected resource, and enforcement point. Check both a denied case and a legitimate case.',
  testing: 'Choose the observable contract and the lowest layer that can detect a broken result. Control time, randomness, and external state when relevant.',
  operations: 'Separate desired state from observed production state. Prefer reversible changes and a concrete signal that users have recovered.',
  architecture: 'Map owners, contracts, and failure boundaries before introducing an abstraction. Prefer evidence from callers over diagram-only reasoning.',
  mobile: 'Follow the user task through lifecycle, connectivity, and permission changes. Check what survives interruption or restoration.',
  ai: 'Identify the model input, trusted instructions, tool boundary, and evidence in the output. Distinguish a model claim from a verified fact.'
};
for (const topic of topics) {
  if (!domainLens[topic.domain]) throw new Error(`No decision guidance for domain: ${topic.domain}`);
}

const modes = {
  plan: {
    purpose: 'Plan', description: 'Use when the user requests a design or implementation plan for',
    goal: t => `Produce a repository-grounded plan for ${t.focus}, without changing code on a planning-only request.`,
    think: t => `Find the smallest boundary that can own the change. Prefer an existing contract or component when it fits. The plan must preserve this invariant: ${t.invariant}.`,
    steps: t => [
      `Read the request, project instructions, entry points, and relevant tests for ${t.focus}. Trace one current path end to end.`,
      'Name the intended behavior and affected callers, stored data, interfaces, and user-facing paths. Separate confirmed facts from assumptions.',
      'Compare the viable implementation boundaries and choose the smallest complete one. Include compatibility or migration work only when the current code requires it.',
      `Order the work into executable steps. Include acceptance checks for ${t.check}, a normal path, and the most relevant failure path.`
    ],
    proof: t => `A reader can identify where to start, what to change, and how to prove ${t.invariant}.`,
    output: 'Give the chosen approach, affected files or modules, ordered steps, and observable acceptance checks. If implementation was also requested, continue with it.'
  },
  build: {
    purpose: 'Build', description: 'Use when implementing a requested change to',
    goal: t => `Implement a complete, narrow change to ${t.focus} in the existing project.`,
    think: t => `Trace input to observable result before editing. Preserve neighboring contracts and unrelated user edits. The change must maintain: ${t.invariant}.`,
    steps: t => [
      'Inspect the working tree, current implementation, callers, tests, and actual project commands.',
      `Make the smallest complete change across the necessary boundaries for ${t.focus}; handle the normal path and the relevant failure path.`,
      `Add or update a regression check that would fail if ${t.invariant} were broken. Include ${t.check} where applicable.`,
      'Run focused checks, then relevant broader checks. Inspect the diff for missed callers, unintended edits, and documentation drift.'
    ],
    proof: t => `The requested behavior works and a check observes ${t.check} or explains why that scenario could not be exercised.`,
    output: 'Report changed behavior, files, checks and results, and remaining limits. Publish or deploy only when the user requested that action.'
  },
  debug: {
    purpose: 'Debug', description: 'Use when diagnosing an error or regression in',
    goal: t => `Locate the first incorrect boundary in ${t.focus} and fix it when the user requested a fix.`,
    think: t => `Distinguish observed facts from hypotheses. A downstream error may be a symptom; find the first point where this rule stops holding: ${t.invariant}.`,
    steps: t => [
      'Capture expected and actual behavior, the triggering input, versions, and a small reproducible case.',
      `Trace the relevant value or state through ${t.focus}. Compare a passing path with the failing path and inspect the first divergence.`,
      `Test the leading hypothesis with a focused observation; include ${t.check} when it can discriminate causes. Avoid repeating an experiment that adds no evidence.`,
      'If fixing, change the cause at its owning boundary, add a regression check, and rerun the reproducer plus neighboring behavior.'
    ],
    proof: t => `The evidence shows why the rule failed (${t.invariant}) and whether the correction restores it.`,
    output: 'Explain the causal chain, correction or proposed correction, commands and results, and remaining uncertainty. Keep diagnosis-only work read-only.'
  },
  review: {
    purpose: 'Review', description: 'Use for a read-only review of code or changes involving',
    goal: t => `Find actionable defects in ${t.focus}, with evidence rather than speculative warnings.`,
    think: t => `Ask what concrete input or state could break this rule: ${t.invariant}. Check whether existing guards prevent it. When reviewing a change, also check whether that change introduced the issue.`,
    steps: t => [
      'Establish the requested scope. If there is a change, identify its diff base; otherwise review current behavior without inventing a diff. Read relevant callers, contracts, and tests.',
      `Trace ${t.focus} through a realistic normal case and a case involving ${t.check}.`,
      'For each candidate finding, identify a trigger and observable consequence. Check nearby guards and use a contained reproducer when cheap.',
      'Rank confirmed findings by impact; keep unverified concerns and coverage limits separate.'
    ],
    proof: t => `Each finding shows a specific way to break the rule (${t.invariant}), or the review states what it could not verify.`,
    output: 'Give location, trigger, consequence, severity, and correction direction for each finding. State whether it was introduced by a change when that can be verified. Make no edits or remote comments on a review-only request.'
  },
  test: {
    purpose: 'Test', description: 'Use when adding or evaluating automated tests for',
    goal: t => `Create tests that detect a meaningful failure in ${t.focus}.`,
    think: t => `Assert public behavior rather than private call order. A useful test must fail when ${t.invariant} breaks.`,
    steps: t => [
      'Identify the behavior contract, existing test runner, fixtures, and the lowest layer that can observe the result.',
      `Choose a normal case, a boundary or failure case, and ${t.check}; state what each case proves.`,
      'Build isolated fixtures and control external state. Where practical, confirm a regression test fails against the previous behavior.',
      'Run the new tests and related suite. Investigate flaky dependencies instead of masking failures with retries.'
    ],
    proof: t => `The tests detect violations of ${t.invariant} and pass for the intended behavior.`,
    output: 'Report cases covered, test commands and results, and behavior or environments still untested.'
  },
  docs: {
    purpose: 'Document', description: 'Use when writing or updating documentation for',
    goal: t => `Help the intended reader complete a real task involving ${t.focus}.`,
    think: t => `Use the implementation as the source of truth. Explain ${t.invariant} in reader-facing terms rather than repeating internal code comments.`,
    steps: t => [
      'Identify the reader, task, existing documentation location, and current implemented behavior.',
      `Verify names, commands, defaults, outputs, and failure behavior for ${t.focus} against code or executable help.`,
      `Write the shortest working path, a minimal example, and recovery guidance covering ${t.check}. Link detailed references instead of copying them.`,
      'Run harmless examples where possible and check links and paths. Label behavior that could not be verified.'
    ],
    proof: t => `A reader can complete the task and understand the constraint ${t.invariant}.`,
    output: 'Summarize the documentation change, examples checked, and any environment-dependent claim still unverified.'
  }
};

const existing = ['gg-plan', 'gg-build', 'gg-debug', 'gg-review', 'gg-test', 'gg-security', 'gg-docs', 'gg-handoff'];
const names = [];
for (const topic of topics) {
  for (const [mode, instruction] of Object.entries(modes)) {
    const name = `gg-${topic.slug}-${mode}`;
    names.push(name);
    const content = `---\nname: ${name}\ndescription: ${instruction.description} ${topic.focus}.\n---\n\n# ${instruction.purpose} ${topic.focus}\n\n## What this skill does\n\n${instruction.goal(topic)}\n\n## How to think\n\n${instruction.think(topic)} ${domainLens[topic.domain]}\n\n## Workflow\n\n${instruction.steps(topic).map((step, index) => `${index + 1}. ${step}`).join('\n')}\n\n## Done when\n\n${instruction.proof(topic)}\n\n## What to deliver\n\n${instruction.output}\n`;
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
