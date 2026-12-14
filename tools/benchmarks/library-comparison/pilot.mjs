import { applyEdits, numbered, instructions } from './patch.mjs';
import {
  patch,
  batch,
  composition,
  compositionPrompt,
  brief,
  direct,
  filtered,
  dependent,
} from './composition.mjs';
import { schedule } from './plan.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

export const root = path.resolve(process.env.P13_ROOT);
const native = patch && process.env.P13_COMPACT === 'native';
const contrast = native || (patch && process.env.P13_COMPACT === 'contrast');
const lean = contrast || (patch && process.env.P13_COMPACT === 'lean');
const compact = lean || (patch && process.env.P13_COMPACT === '1');
function profile() {
  if (brief) return process.env.P13_PROFILE;
  if (native) return 'native';
  if (contrast) return 'contrast';
  if (lean) return 'lean';
  if (compact) return 'compact';
  if (patch) return 'patch';
  if (batch) return 'batch';
  return composition ? 'composition' : 'pilot';
}
export const mode = profile();
export const model = 'gpt-6.3-astra';
export const kits = {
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
  .filter((x) => !(direct || filtered) || x.caseId === 'crud.create')
  .filter((x) => !dependent || x.caseId === 'dependent-form.modify')
  .filter(
    (x) => !composition || brief || (x.library === 'mui' && (batch || x.caseId === 'crud.create')),
  )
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
export const compactFlags = [
  ...[
    'browser_use',
    'computer_use',
    'image_generation',
    'view_image',
    'goals',
    'sleep_tool',
    'code_mode',
    'unified_exec',
  ].flatMap((name) => ['--disable', name]),
  '-c',
  'web_search="disabled"',
];

function crudPrompt(job) {
  if (!compact || job.lib !== 'dreadnought') return prompt(job);
  return prompt(job).replace(
    'Built in local CRUD,',
    'CrudView owns rows, trims required checks, applies saves/deletes and ignores aborted results. Return a row from onSave, onDelete may be a no-op, load can return fixture. Built-in',
  );
}

function leanPrompt(crud, form) {
  const full = prompt(crud);
  const api =
    crud.lib === 'dreadnought'
      ? '@dreadnought/ui/react CrudView(title,fields:[{key,label,type?,required?,defaultSortOrder?:"ascend"}],rowKey:r=>r.id,grid:{rowSelection:{},pagination:false},load:async()=>rows,onSave:async(draft,old)=>row,onDelete:()=>{},actions:({reload})=>node). Owns all UI, focus, required validation, CRUD state and aborts. Use fixture directly for load, return row only for save, no mirrored state. Button variant="outlined" for secondary.'
      : full.split('API: ')[1];
  return [
    'Two independent React 19 modules. Output raw CRUD App.jsx then line ' +
      separator +
      ' then form edits only. No fences, tools or explanation. Concise readable code. Only assigned kit, React and native HTML/CSS. Local data. Russian, polished responsive kit defaults, system font, visible focus, keyboard and focus restoration, named controls, subordinate secondary buttons, no page overflow or console errors at 1920x1080 and 390x844.',
    'CRUD: export default function App(). Use kit dialog or integrated CRUD, internal table scroll. No test hooks.',
    crud.task,
    JSON.stringify(crud.fixture),
    full
      .split('Keep changes locally,')[1]
      .split('API: ')[0]
      .trimStart()
      .replace('retry may', 'Local changes, retry may'),
    api,
    'Form: keep starter controls, light cards, blue accent, all testids, visible JSON result, editable during checks. Website only: absolute http(s) URL input data-testid=url and checkbox data-testid=consent. Replace original lines in ascending order with @@ START-END @@ on its own line then raw replacement text (inclusive, no line numbers).',
    form.task,
    JSON.stringify(form.fixture),
    numbered(base(form.lib)),
  ].join('\n');
}

export function batchPrompt(items) {
  const [crud, form] = items;
  if (native)
    return leanPrompt(crud, form)
      .replace(
        'Concise readable code.',
        'Readable code. Prefer high-level kit composition, native constraint validation and minimal edits. Avoid duplicate state or validation. Use explicit 12px gaps between headings, counters and actions. Keep the error simulation secondary.',
      )
      .replace(
        'Form: keep',
        'Form: style submit blue/white, reset white/dark, disabled select gray. Keep',
      );
  if (contrast)
    return leanPrompt(crud, form)
      .replace(
        'Form: keep',
        'Form: explicitly style submit solid blue with white text, reset white with dark text and border, disabled select gray. Keep',
      )
      .replace(
        'Concise readable code.',
        'Concise readable code. Use built-in validation and layout where available.',
      );
  if (lean) return leanPrompt(crud, form);
  if (patch)
    return [
      'Two independent modules. First output the complete CRUD JSX file, then this separator on its own line:',
      separator,
      'Then output ONLY line edits to the second module. Concise readable code. Use kit defaults, no unnecessary CSS. Secondary actions visually subordinate.',
      crudPrompt(crud),
      'Second module. Preserve starter appearance and behavior. Replace inclusive original line ranges in increasing order. For each edit write @@ START-END @@ on its own line followed by raw replacement lines without numbers. To insert, replace one line including its original content. No fences.',
      prompt(form)
        .replace('Produce ONLY raw App.jsx', 'Patch App.jsx')
        .replace(base(form.lib), numbered(base(form.lib))),
    ].join('\n');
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
export function modules(code, items) {
  const [crud, form] = splitBatch(code);
  return [crud, patch ? applyEdits(base(items[1].lib), form) : form];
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
  const parts = modules(message.item.text, job.items);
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
  if (brief) throw Error('Use brief.mjs for this profile');
  if (jobs.length !== (batch ? 4 : composition ? 2 : 16)) throw Error('schedule');
  const profile = path.join(root, 'profile.json');
  if (fs.existsSync(profile) && JSON.parse(fs.readFileSync(profile, 'utf8')) !== mode)
    throw Error('Use separate roots for each profile');
  const run = path.join(root, 'runs');
  if (composition && fs.existsSync(run) && !fs.existsSync(profile))
    throw Error('Expected fresh root');
  fs.mkdirSync(run, { recursive: true });
  fs.writeFileSync(profile, JSON.stringify(mode));
  const queue = batch ? batches() : jobs;
  if (patch && process.env.P13_FIRST === 'mui') queue.reverse();
  for (const job of queue) {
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
    const configFile = path.join(root, 'instructions.txt');
    if (patch) fs.writeFileSync(configFile, instructions);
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
        ...(compact ? compactFlags : []),
        ...(patch
          ? ['-c', 'model_instructions_file=' + JSON.stringify(configFile.replaceAll('\\', '/'))]
          : []),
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
      const parts = modules(code, job.items);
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
