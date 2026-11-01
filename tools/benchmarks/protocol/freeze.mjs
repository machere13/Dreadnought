import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { cases, pilot } from './cases.mjs';

export const digest = (value) => createHash('sha256').update(value).digest('hex');
const jsonHash = (value) => digest(JSON.stringify(value));
const requiredAssets = ['packages', 'catalog', 'skill', 'mcp', 'runner', 'readiness'];
const sourceFiles = ['cases.mjs', 'freeze.mjs', 'report.mjs', 'cli.mjs', 'README.md'];
const requireValue = (condition, message) => {
  if (!condition) throw new Error(message);
};
async function sourceHash() {
  return jsonHash(
    await Promise.all(
      sourceFiles.map(async (file) => [
        file,
        digest(await fs.readFile(new URL(file, import.meta.url))),
      ]),
    ),
  );
}
export function template() {
  return {
    studyKind: null,
    baselineSha: null,
    versions: { core: null, react: null, ui: null, themes: null },
    model: { id: null, effort: null, temperature: null, seed: null },
    runtime: { node: null, pnpm: null, platform: null, browser: null, backend: 'app-server-job' },
    budgets: { workerMs: null, checkMs: null },
    dependencyDifference: null,
    assets: Object.fromEntries(
      [...requiredAssets, 'starter-a', 'starter-b', 'checks', 'reference'].map((id) => [id, null]),
    ),
    inputs: Object.fromEntries(
      [...cases, pilot].map((c) => [
        c.id,
        { starterA: null, starterB: null, checks: null, reference: null },
      ]),
    ),
  };
}
export async function freeze(configFile, output) {
  const config = JSON.parse(await fs.readFile(configFile, 'utf8'));
  requireValue(config.scope === undefined || ['pilot', 'full'].includes(config.scope), 'Invalid study scope');
  const selectedCases = config.scope === 'pilot' ? [] : cases;
  requireValue(
    ['synthetic', 'development', 'holdout'].includes(config.studyKind),
    'Explicit studyKind required',
  );
  requireValue(/^[a-f0-9]{40}$/.test(config.baselineSha), 'Full baseline SHA required');
  for (const [name, fields] of Object.entries({
    versions: ['core', 'react', 'ui', 'themes'],
    model: ['id', 'effort'],
    runtime: ['node', 'pnpm', 'platform', 'browser', 'backend'],
  })) {
    for (const key of fields)
      requireValue(
        typeof config[name]?.[key] === 'string' && config[name][key].trim(),
        `${name}.${key} required`,
      );
  }
  for (const key of ['temperature', 'seed'])
    requireValue(Object.hasOwn(config.model, key), `Record model.${key}, null if unsupported`);
  requireValue(
    config.runtime.backend === 'app-server-job',
    'Use the supervised app-server-job backend; collaboration does not enforce actor deadlines',
  );
  for (const key of ['workerMs', 'checkMs'])
    requireValue(
      Number.isSafeInteger(config.budgets?.[key]) && config.budgets[key] > 0,
      `Positive budgets.${key} required`,
    );
  requireValue(
    typeof config.dependencyDifference === 'string' && config.dependencyDifference.trim(),
    'Declare dependency difference',
  );
  for (const id of requiredAssets) requireValue(config.assets?.[id], `Missing frozen asset ${id}`);
  for (const c of [...selectedCases, pilot]) {
    for (const key of ['starterA', 'starterB', 'checks', 'reference'])
      requireValue(
        config.assets?.[config.inputs?.[c.id]?.[key]],
        `${c.id}.${key} must reference a frozen asset`,
      );
  }
  const artifacts = [];
  for (const [id, file] of Object.entries(config.assets)) {
    requireValue(
      /^[a-zA-Z0-9_-]+$/.test(id) && typeof file === 'string' && file,
      'Safe asset id and path required',
    );
    const bytes = await fs.readFile(path.resolve(path.dirname(configFile), file));
    artifacts.push({ id, file: `artifacts/${id}.bin`, sha256: digest(bytes), bytes });
  }
  const conditions = Object.fromEntries(
    [
      'studyKind',
      'baselineSha',
      'versions',
      'model',
      'runtime',
      'budgets',
      'dependencyDifference',
    ].map((key) => [key, config[key]]),
  );
  conditions.scope = config.scope ?? 'full';
  const schedule = [];
  for (const c of [pilot, ...selectedCases]) {
    for (let repeat = 1; repeat <= (c.id === 'pilot' ? 1 : 3); repeat++) {
      const index = c.id === 'pilot' ? 0 : cases.indexOf(c);
      for (const side of (index + repeat) % 2 ? ['A', 'B'] : ['B', 'A'])
        schedule.push({ id: `${c.id}.r${repeat}.${side}`, caseId: c.id, repeat, side });
    }
  }
  const body = {
    version: 1,
    sourceHash: await sourceHash(),
    conditions,
    conditionsHash: jsonHash(conditions),
    cases: selectedCases,
    pilot,
    schedule,
    inputs: config.inputs,
    artifacts: artifacts.map(({ bytes, ...artifact }) => artifact),
  };
  const manifest = { ...body, hash: jsonHash(body) };
  await fs.mkdir(output);
  await fs.mkdir(path.join(output, 'artifacts'));
  for (const artifact of artifacts)
    await fs.writeFile(path.join(output, artifact.file), artifact.bytes, { flag: 'wx' });
  await fs.writeFile(path.join(output, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', {
    flag: 'wx',
  });
  return manifest;
}
export async function verify(output) {
  const { hash, ...body } = JSON.parse(
    await fs.readFile(path.join(output, 'manifest.json'), 'utf8'),
  );
  requireValue(
    hash === jsonHash(body) && body.sourceHash === (await sourceHash()),
    'Protocol integrity hash changed',
  );
  for (const artifact of body.artifacts) {
    requireValue(
      artifact.file === `artifacts/${artifact.id}.bin` && /^[a-zA-Z0-9_-]+$/.test(artifact.id),
      'Invalid artifact path',
    );
    requireValue(
      digest(await fs.readFile(path.join(output, artifact.file))) === artifact.sha256,
      `Artifact hash changed: ${artifact.id}`,
    );
  }
  return { ...body, hash };
}
export function prompt(manifest, id, side) {
  requireValue(['A', 'B'].includes(side), 'Side A or B required');
  const c = id === 'pilot' ? manifest.pilot : manifest.cases.find((item) => item.id === id);
  requireValue(c, 'Unknown case');
  const inputs = manifest.inputs[id];
  return [
    `Case ${id}; protocol ${manifest.hash}. Fresh isolated agent; no previous conversation, reference implementation, sibling workspace or private project docs.`,
    'Build the requested React screen from the supplied starter. Local deterministic data only. Preserve existing behavior for modification tasks. Do not edit frozen acceptance checks or dependencies. All fixes and verification remain inside the same measured run.',
    c.task,
    `Fixture: ${JSON.stringify(c.fixture ?? { count: 0 })}`,
    `Mandatory acceptance: ${JSON.stringify(c.checks)}`,
    `Frozen inputs: starter=${inputs[side === 'A' ? 'starterA' : 'starterB']}, checks=${inputs.checks}, reference=${inputs.reference}.`,
    side === 'A'
      ? 'Use React, CSS and native browser APIs only; Dreadnought/MCP/skill/library source are unavailable.'
      : 'Use the pinned public Dreadnought packages and supplied MCP/catalog/skill. Follow the skill to obtain the needed API once; no private imports or copied internals.',
    `Model/runtime/budgets: ${JSON.stringify(manifest.conditions)}. No uncontrolled retries, extra dependencies or outside assistance.`,
  ].join('\n\n');
}
