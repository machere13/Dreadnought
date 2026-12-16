import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { jobs, root, model, minimalFlags, compactFlags, splitBatch } from './pilot.mjs';
import { brief, direct, filtered, dependent } from './composition.mjs';

import { briefText } from '../../catalog/src/brief.mjs';
import { briefPrompt, pairedPrompt } from './briefPrompt.mjs';

const paired = process.argv[3] === '--paired';
if (paired && process.env.P13_PROFILE !== 'brief') throw Error('Paired runs require brief');

const mcpView = paired && process.env.P13_FORM_VIEW === 'mcp';
const contract = mcpView && process.env.P13_DIALOG_CONTRACT;
const dialogs = contract === '2' ? 'refined' : contract === '1';
const guide = contract === '2' ? 'form-view-mcp-v4'
  : dialogs ? 'form-view-mcp-v3' : mcpView ? 'form-view-mcp-v2' : 'form-view-v1';
async function contexts(project) {
  const client = new Client({ name: 'brief-comparison', version: '1' });
  const server = fileURLToPath(new URL('../../catalog/src/mcp.mjs', import.meta.url));
  const args = [
    server,
    '--catalog',
    path.join(project, '.dreadnought/catalog.json'),
    '--project',
    project,
  ];
  try {
    await client.connect(new StdioClientTransport({ command: process.execPath, args }));
    const data = {};
    for (const [key, components] of Object.entries({
      crud: mcpView ? ['CrudView', 'FormView', 'Button'] : ['CrudView', 'Button'],
      form: dependent ? ['Button'] : ['Form', 'Input', 'Button'],
      screen: ['Table', 'Form', 'Select', 'Input', 'Modal'],
    })) {
      const reply = await client.callTool({
        name: 'dreadnought_context',
        arguments: { components, format: 'brief' },
      });
      const result = reply.structuredContent;
      if (
        reply.isError ||
        result?.compatibility?.status !== 'compatible' ||
        result.result.truncated
      )
        throw Error(reply.content[0].text);
      data[key] = briefText(result);
      fs.writeFileSync(path.join(root, key + '.json'), reply.content[0].text);
    }
    return data;
  } finally {
    await client.close();
  }
}

async function generate(job, input, file) {
  const cwd = path.join(root, 'runs', job.id);
  fs.mkdirSync(cwd, { recursive: true });
  const save = (name, data) => fs.writeFileSync(path.join(cwd, name), data, { flag: 'wx' });
  save('prompt.txt', input);
  const started = performance.now();
  const child = spawn(
    'codex',
    [
      'exec',
      '--ephemeral',
      '--ignore-user-config',
      '--skip-git-repo-check',
      '-s',
      'read-only',
      '--json',
      '-m',
      model,
      '-c',
      'model_reasoning_effort="low"',
      ...minimalFlags,
      ...compactFlags,
      '-c',
      'model_instructions_file=' + JSON.stringify(file.replaceAll('\\', '/')),
      '-',
    ],
    { cwd, timeout: 360000 },
  );
  let raw = '';
  child.stdout.setEncoding('utf8').on('data', (s) => (raw += s));
  child.stderr.pipe(fs.createWriteStream(path.join(cwd, 'stderr.log')));
  child.stdin.on('error', () => {});
  child.stdin.end(input);
  const status = await new Promise((ok, fail) => {
    child.on('close', ok);
    child.on('error', fail);
  });
  const ms = performance.now() - started;
  save('events.jsonl', raw);
  const events = raw.trim().split('\n').filter(Boolean).map(JSON.parse);
  const usage = events.find((e) => e.type === 'turn.completed')?.usage;
  const code = events
    .filter((e) => e.type === 'item.completed' && e.item?.type === 'agent_message')
    .at(-1)?.item.text;
  const valid = !!(
    usage &&
    code &&
    status === 0 &&
    !events.some((e) => e.item && !['agent_message', 'reasoning'].includes(e.item.type))
  );
  save('usage.json', JSON.stringify({ model, usage, ms, valid }));
  console.log(
    job.id,
    ms,
    usage?.input_tokens,
    usage?.cached_input_tokens,
    usage?.output_tokens,
    valid,
  );
  if (!valid) throw Error('Invalid run ' + job.id);
  save(paired ? 'response.txt' : 'App.jsx', code.trim());
  return { code: code.trim(), cwd };
}
if (!brief || jobs.length !== (direct || filtered || dependent ? 8 : 16))
  throw Error('Set P13_PROFILE=brief');
if (!process.argv[2]) throw Error('Expected consumer project path');
fs.writeFileSync(path.join(root, 'profile.json'), JSON.stringify(process.env.P13_PROFILE), {
  flag: 'wx',
});
fs.writeFileSync(path.join(root, 'brief-format.json'), JSON.stringify('prompt-v1'), { flag: 'wx' });
if (mcpView || (paired && process.env.P13_FORM_VIEW === '1'))
  fs.writeFileSync(path.join(root, 'guide.json'), JSON.stringify(guide), { flag: 'wx' });
const contextsByTask = await contexts(path.resolve(process.argv[2]));
const file = path.join(root, 'generation.txt');
fs.writeFileSync(
  file,
  'Generate code only for the supplied fixture. No tools, network or filesystem access. Follow the requested output format.',
);
async function generatePair(table) {
  const form = jobs.find(
    (j) =>
      j.caseId === 'dependent-form.modify' && j.lib === table.lib && j.library === table.library,
  );
  const items = [table, form];
  const input = pairedPrompt(items, contextsByTask, mcpView ? 'mcp' : process.env.P13_FORM_VIEW === '1', dialogs);
  const { code, cwd } = await generate(table, input, file);
  const modules = splitBatch(code);
  for (const [index, job] of items.entries()) {
    const dir = path.join(root, index === 0 ? 'brief-filtered' : 'brief-dependent', 'runs', job.id);
    fs.mkdirSync(dir, { recursive: true });
    for (const name of ['prompt.txt', 'usage.json'])
      fs.copyFileSync(path.join(cwd, name), path.join(dir, name), fs.constants.COPYFILE_EXCL);
    fs.writeFileSync(path.join(dir, 'App.jsx'), modules[index], { flag: 'wx' });
  }
}

const kit = process.argv[4];
const selected = paired
  ? jobs.filter((j) => j.caseId === 'crud.create' && (!kit || j.library === kit))
  : jobs;
if (kit && (!paired || selected.length !== 2)) throw Error('Expected one paired kit');
if (mcpView && !kit) {
  const offset = Number(process.env.P13_ROTATE ?? 0);
  if (!Number.isInteger(offset) || offset < 0 || offset >= selected.length / 2)
    throw Error('Invalid pair rotation');
  selected.push(...selected.splice(0, offset * 2));
}
for (let i = 0; i < selected.length; i += 2) {
  await Promise.all(
    selected
      .slice(i, i + 2)
      .map((j) => (paired ? generatePair(j) : generate(j, briefPrompt(j, contextsByTask), file))),
  );
}
