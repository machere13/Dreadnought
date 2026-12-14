const fs = await import('node:fs');
const path = await import('node:path');
const { createHash } = await import('node:crypto');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const sha = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const palette = sha(
  new URL('../../../packages/themes/src/default/buttons-on-light.css', import.meta.url),
);
const root = path.resolve(process.argv[2]);
const runs = new Map();
for (const entry of fs.readdirSync(root).filter((name) => name.endsWith('.json'))) {
  const data = read(path.join(root, entry));
  const { run, job, key, errors, screens } = data;
  const source = path.join(path.dirname(root), run);
  const [summary] = read(path.join(source, 'summary.json'));
  const side = job === 'batch-mui' ? summary.other : summary.dn;
  const [crud, form] = side.screens;
  const dir = path.join(source, 'runs', form.id);
  if (
    job !== side.id ||
    entry !== key + '.json' ||
    data.css !== palette ||
    data.bundle !== sha(path.join(dir, 'out.js'))
  )
    throw Error('Replay mismatch');
  const passed = errors.length === 0 && screens.join(',') === '1920,390';
  const scores = passed ? read(path.join(root, 'review', key + '.json')) : null;
  if (scores && (scores.length !== 5 || !scores.every((n) => [0, 1, 2].includes(n))))
    throw Error('Invalid rating');
  const pair = runs.get(run) ?? {
    run,
    matched: summary.matched,
    excluded: summary.excluded.filter((x) => x !== 'quality'),
  };
  if (pair[job]) throw Error('Duplicate replay');
  const sum = (items) => items.reduce((x, y) => x + y, 0);
  pair[job] = {
    key,
    tokens: side.tokens,
    generation: side.generation,
    crud: crud.design,
    form: scores,
    errors,
    passed: !!(crud.passed && scores && scores.every((x) => x > 0) && sum(scores) >= 8),
    design: scores ? sum(crud.design) + sum(scores) : null,
  };
  runs.set(run, pair);
}
for (const pair of runs.values()) {
  const a = pair['batch-mui'],
    b = pair['batch-dreadnought'];
  if (!a || !b) throw Error('Missing replay');
  if (!a.passed || !b.passed) pair.excluded.push('quality');
  pair.saving = pair.excluded.length ? null : 100 * (1 - b.tokens / a.tokens);
  pair.noDesignLoss = pair.saving !== null && b.design >= a.design;
  pair.tokenGoal = pair.noDesignLoss && 5 * b.tokens <= 4 * a.tokens;
}
console.log(JSON.stringify([...runs.values()], null, 2));
