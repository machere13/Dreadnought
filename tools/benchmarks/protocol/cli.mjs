import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cases, pilot } from './cases.mjs';
import { digest, freeze, verify, template, prompt } from './freeze.mjs';
import { summarize, markdown } from './report.mjs';

async function evidence(root, reference) {
  if (
    !reference ||
    typeof reference.file !== 'string' ||
    !/^[a-f0-9]{64}$/.test(reference.sha256 ?? '')
  )
    return 'missing evidence reference';
  const candidate = path.resolve(root, reference.file);
  const outside = (file) => {
    const relative = path.relative(root, file);
    return relative.startsWith('..') || path.isAbsolute(relative);
  };
  if (outside(candidate)) throw new Error('Evidence must stay inside results directory');
  try {
    const real = await fs.realpath(candidate);
    if (outside(real)) throw new Error('Evidence symlink escapes results directory');
    return digest(await fs.readFile(real)) === reference.sha256
      ? null
      : 'evidence hash changed: ' + reference.file;
  } catch (error) {
    if (error.code === 'ENOENT') return 'missing evidence: ' + reference.file;
    throw error;
  }
}
export async function reportFiles(directory, resultsFile) {
  const manifest = await verify(directory);
  const data = JSON.parse(await fs.readFile(resultsFile, 'utf8'));
  const root = await fs.realpath(path.dirname(path.resolve(resultsFile)));
  for (const run of data.runs) {
    const references = [
      ...(run.quality?.evidence ?? []),
      ...(run.actors ?? []).map((a) => ({ file: a.source, sha256: a.sourceHash })),
      ...(run.cost?.evidence ? [run.cost.evidence] : []),
    ];
    run.evidenceProblems = [];
    for (const reference of references) {
      const problem = await evidence(root, reference);
      if (problem) run.evidenceProblems.push(problem);
    }
  }
  return summarize(manifest, data);
}
async function main(args) {
  const [command, first, second, third] = args;
  if (command === 'cases') return { cases, pilot };
  if (command === 'template') return template();
  if (command === 'freeze' && first && second)
    return freeze(path.resolve(first), path.resolve(second));
  if (command === 'verify' && first) return verify(path.resolve(first));
  if (command === 'prompt' && first && second && third)
    return prompt(await verify(path.resolve(first)), second, third);
  if (command === 'report' && first && second) {
    const result = await reportFiles(path.resolve(first), path.resolve(second));
    return third === '--markdown' ? markdown(result) : result;
  }
  throw new Error(
    'Usage: cases | template | freeze CONFIG NEW-DIRECTORY | verify DIRECTORY | prompt DIRECTORY CASE A|B | report DIRECTORY RESULTS [--markdown]',
  );
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2))
    .then((result) =>
      console.log(typeof result === 'string' ? result : JSON.stringify(result, null, 2)),
    )
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}
