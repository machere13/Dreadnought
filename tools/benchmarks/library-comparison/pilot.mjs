import { composition, compositionPrompt } from './composition.mjs';
import { schedule } from './plan.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

export const root = path.resolve(process.env.P13_ROOT);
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
  .filter((x) => !composition || (x.library === 'mui' && x.caseId === 'crud.create'))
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
  if (composition) return compositionPrompt(job);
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (jobs.length !== (composition ? 2 : 16)) throw Error('schedule');
  const profile = path.join(root, 'profile.json');
  const mode = composition ? 'composition' : 'pilot';
  if (fs.existsSync(profile) && JSON.parse(fs.readFileSync(profile, 'utf8')) !== mode)
    throw Error('Use separate roots for each profile');
  const run = path.join(root, 'runs');
  if (composition && fs.existsSync(run) && !fs.existsSync(profile))
    throw Error('Expected fresh root');
  fs.mkdirSync(run, { recursive: true });
  fs.writeFileSync(profile, JSON.stringify(mode));
  for (const job of jobs) {
    const dir = path.join(run, job.id);
    if (fs.existsSync(path.join(dir, 'usage.json'))) {
      const prior = JSON.parse(fs.readFileSync(path.join(dir, 'usage.json'), 'utf8'));
      if (
        prior.model !== model ||
        prior.sha !== createHash('sha256').update(prompt(job)).digest('hex')
      )
        throw Error('Use a new P13_ROOT for changed inputs');
      continue;
    }
    if (fs.existsSync(dir)) {
      const archive = path.join(root, 'interrupted');
      fs.mkdirSync(archive, { recursive: true });
      fs.renameSync(dir, path.join(archive, job.id + '-' + Date.now()));
    }
    fs.mkdirSync(dir);
    const input = prompt(job);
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
    if (code)
      fs.writeFileSync(path.join(dir, 'App.jsx'), code.replace(/^\s*```\w*\s*|\s*```\s*$/g, ''));
    console.log(JSON.stringify(data));
    if (!usage && proc.error?.code !== 'ETIMEDOUT')
      throw Error(proc.error ?? events.at(-1)?.message ?? 'missing usage');
  }
}
