import { batch, composition, compositionPrompt } from './composition.mjs';
import { schedule } from './plan.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

export const root = path.resolve(process.env.P13_ROOT);
export const mode = batch ? 'batch' : composition ? 'composition' : 'pilot';
export const model = 'gpt-6.3-astra';
const kits = {
  'radix-ui':
    'import {Dialog, Label} from "radix-ui"; // Dialog.Root open onOpenChange, Portal Overlay Content Title Description; Label.Root',
  'shadcn-ui':
    'import {Button} from "ui/button"; import {Dialog,DialogContent,DialogTitle,DialogDescription} from "ui/dialog"; // open onOpenChange',
  mui: 'import {Button,Dialog,DialogTitle,DialogContent} from "@mui/material"; // open onClose',
  antd: 'import {Button,Modal} from "antd"; // Modal open onCancel footer={null} title children. Button htmlType',
  dreadnought:
    'import {Button,Modal} from "@dreadnought/ui/react"; // <Modal open={open} onOpenChange={setOpen} title="..." content={body}>{()=>null}</Modal> Button type onClick',
};
export const jobs = schedule
  .filter((x) => !composition || (x.library === 'mui' && (batch || x.caseId === 'crud.create')))
  .filter((x) => x.repeat === 1 && ['crud.create', 'dependent-form.modify'].includes(x.caseId))
  .flatMap((x) => x.order.map((lib) => ({ ...x, lib, id: x.pair + '-' + lib })));

export function base(lib) {
  const radix = lib === 'radix-ui';
  const imp = radix
    ? 'import {Label} from "radix-ui";'
    : kits[lib].split(';')[0].replace(/Button,.*?}/, 'Button}') + ';';
  return (
    imp +
    '\n' +
    fs
      .readFileSync(new URL('./starter.jsx', import.meta.url), 'utf8')
      .replaceAll('FieldLabel', radix ? 'Label.Root' : 'label')
      .replaceAll('SubmitButton', radix ? 'button' : 'Button')
      .replaceAll('buttonType', lib === 'antd' ? 'htmlType' : 'type')
  );
}
export function prompt(job) {
  if (composition && job.caseId === 'crud.create') return compositionPrompt(job);
  const form = job.caseId.includes('form');
  return `Produce ONLY raw App.jsx with export default function App(), no fences, tools or explanation. React 19 JSX automatic runtime, local data only, no network. Use assigned UI kit for ${form ? 'the existing controls' : 'dialog(s)'} and React/native HTML/CSS for the rest. No other imports. Inline CSS in <style> if needed. Responsive, polished, readable light admin workspace in Russian, blue accent, white cards on pale background, visible focus. 1920x1080 and 390x844. Keyboard accessible, restore focus, no page overflow or console errors. Buttons must have visible text or accessible names.
${job.task}
Data: ${JSON.stringify(job.fixture)}
${
  form
    ? 'Keep all starter data-testid, result as visible JSON. Add data-testid=url on URL input, consent on checkbox, both only for website. Require valid absolute http(s) URL. Keep controls editable while checking. Starter:\n' +
      base(job.lib)
    : 'Exact data-testid on interactive elements: search, sort (initial ascending, first click descending), add, select-ID (native checkbox), edit-ID, delete-ID (ID replaced by numeric id), name, email, city (text inputs), save, cancel (both dialogs), confirm (delete), simulate (simulate load error), retry. Mark each row data-testid=row-ID and show all fields. Mark states loading (initial and retry), empty, error (load or save failure including offline). No pagination. Search immediately. Use 150ms for loading and saving. A blank name or invalid email must prevent saving. Escape cancels. Clear focus destination after deletion e.g. add. Use semantic accessible dialogs.\nAPI: ' +
      kits[job.lib]
}`;
}

export const separator = '// --- NEXT SCREEN ---';
export const minimalFlags = [
  '-c',
  'skills.include_instructions=false',
  '--disable',
  'apps',
  '--disable',
  'plugins',
  '--disable',
  'shell_tool',
  '--disable',
  'multi_agent',
];
export function batchPrompt(items) {
  const [crud, form] = items;
  return [
    'Output two independent complete JSX modules, each with its own default export. Separate them with exactly one line: ' +
      separator,
    'No code fences. No tools. Module 1:',
    prompt(crud),
    'Module 2 (separate file, preserve starter controls and appearance):',
    prompt(form),
  ].join('\n');
}
export function splitBatch(code) {
  const parts = code.split(/^\s*\/\/ --- NEXT SCREEN ---\s*$/m);
  if (parts.length !== 2 || parts.some((x) => !x.trim()))
    throw Error('Missing or repeated module separator');
  return parts.map((part) => part.trim());
}
export function batches() {
  return ['dreadnought', 'mui'].map((lib) => {
    const items = jobs.filter((j) => j.lib === lib);
    if (
      items.length !== 2 ||
      items[0].caseId !== 'crud.create' ||
      items[1].caseId !== 'dependent-form.modify'
    )
      throw Error('Unexpected batch');
    return { id: 'batch-' + lib, items };
  });
}
export function verifyBatch(dir, job, data) {
  const input = batchPrompt(job.items);
  const events = fs
    .readFileSync(path.join(dir, 'events.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .filter(Boolean)
    .map(JSON.parse);
  const usage = events.filter((event) => event.type === 'turn.completed');
  const message = events
    .filter((event) => event.type === 'item.completed' && event.item?.type === 'agent_message')
    .at(-1);
  if (
    data.id !== job.id ||
    data.model !== model ||
    !data.valid ||
    !message ||
    !data.usage ||
    !Number.isFinite(data.ms) ||
    data.ms <= 0 ||
    events.some(
      (event) => event.item && !['agent_message', 'reasoning'].includes(event.item.type),
    ) ||
    fs.readFileSync(path.join(dir, 'prompt.txt'), 'utf8') !== input ||
    data.sha !== createHash('sha256').update(input).digest('hex') ||
    usage.length !== 1 ||
    JSON.stringify(data.usage) !== JSON.stringify(usage[0].usage)
  )
    throw Error('Inconsistent batch evidence: ' + job.id);
  const parts = splitBatch(message.item.text);
  job.items.forEach((item, index) => {
    const child = path.join(dir, '..', item.id);
    if (
      fs.readFileSync(path.join(child, 'App.jsx'), 'utf8') !== parts[index] ||
      fs.readFileSync(path.join(child, 'prompt.txt'), 'utf8') !== input ||
      !fs.existsSync(path.join(child, 'usage.json'))
    )
      throw Error('Incomplete or modified module: ' + item.id);
  });
}

export function run() {
  if (jobs.length !== (batch ? 4 : composition ? 2 : 16)) throw Error('schedule');
  const profile = path.join(root, 'profile.json');
  if (fs.existsSync(profile) && JSON.parse(fs.readFileSync(profile, 'utf8')) !== mode)
    throw Error('Use separate roots for each profile');
  const run = path.join(root, 'runs');
  if (composition && fs.existsSync(run) && !fs.existsSync(profile))
    throw Error('Expected fresh root');
  fs.mkdirSync(run, { recursive: true });
  fs.writeFileSync(profile, JSON.stringify(mode));
  for (const job of batch ? batches() : jobs) {
    const input = batch ? batchPrompt(job.items) : prompt(job);
    const dir = path.join(run, job.id);
    if (fs.existsSync(path.join(dir, 'usage.json'))) {
      const prior = JSON.parse(fs.readFileSync(path.join(dir, 'usage.json'), 'utf8'));
      if (prior.model !== model || prior.sha !== createHash('sha256').update(input).digest('hex'))
        throw Error('Use a new P13_ROOT for changed inputs');
      if (batch) verifyBatch(dir, job, prior);
      continue;
    }
    if (fs.existsSync(dir)) {
      const archive = path.join(root, 'interrupted');
      fs.mkdirSync(archive, { recursive: true });
      fs.renameSync(dir, path.join(archive, job.id + '-' + Date.now()));
    }
    fs.mkdirSync(dir);

    fs.writeFileSync(path.join(dir, 'prompt.txt'), input);
    console.log(new Date().toISOString(), job.id);
    const start = performance.now();
    const proc = spawnSync(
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
        ...(batch ? minimalFlags : []),
        '-',
      ],
      { cwd: dir, input, encoding: 'utf8', timeout: 300000, maxBuffer: 16000000 },
    );
    const ms = performance.now() - start;
    fs.writeFileSync(path.join(dir, 'events.jsonl'), proc.stdout ?? '');
    fs.writeFileSync(path.join(dir, 'stderr.txt'), proc.stderr ?? String(proc.error));
    const events = (proc.stdout ?? '').trim().split('\n').filter(Boolean).map(JSON.parse);
    const usage = events.find((e) => e.type === 'turn.completed')?.usage;
    const code = events
      .filter((e) => e.item?.type === 'agent_message' && e.type === 'item.completed')
      .at(-1)?.item.text;
    const valid =
      proc.status === 0 &&
      !!usage &&
      !!code &&
      !events.some((e) => e.item && !['agent_message', 'reasoning'].includes(e.item.type));
    const data = {
      id: job.id,
      model,
      ms,
      usage,
      valid,
      sha: createHash('sha256').update(input).digest('hex'),
    };
    fs.writeFileSync(path.join(dir, 'usage.json'), JSON.stringify(data));
    if (batch && valid) {
      const parts = splitBatch(code);
      job.items.forEach((item, index) => {
        const child = path.join(run, item.id);
        fs.mkdirSync(child, { recursive: true });
        fs.writeFileSync(path.join(child, 'App.jsx'), parts[index]);
        fs.writeFileSync(path.join(child, 'prompt.txt'), input);
        fs.writeFileSync(path.join(child, 'usage.json'), JSON.stringify({ parent: job.id, valid }));
      });
    } else if (code)
      fs.writeFileSync(path.join(dir, 'App.jsx'), code.replace(/^\s*```\w*\s*|\s*```\s*$/g, ''));
    console.log(JSON.stringify(data));
    if (!usage && proc.error?.code !== 'ETIMEDOUT')
      throw Error(proc.error ?? events.at(-1)?.message ?? 'missing usage');
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) run();
