import fs from 'node:fs';
import { kits, separator } from './pilot.mjs';
import { compositionPrompt, direct, filtered, dependent } from './composition.mjs';

const read = (name) => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const starter = read('starter.jsx')
  .replaceAll('FieldLabel', 'label')
  .replaceAll('SubmitButton', 'button')
  .replaceAll('buttonType', 'type');
const featureText = (filtered, dependent) =>
  filtered
    ? 'Use integrated CRUD and automatic filters if available. Add a city combobox named Город with unique nonempty choices derived from all current rows. Initially all cities. Combine with search. Provide Сбросить to clear both. City in the dialog stays a text input. Keep row actions visually secondary. '
    : dependent
      ? 'Use the assigned form dependency mechanism if available. When team changes reset project, and when project changes clear URL and consent. Preserve code and comment. '
      : '';
const common =
  (direct
    ? 'Compose the screen from separate table, form, single select, input and modal components. Use all five from the assigned kit when available, otherwise native HTML for missing parts. No integrated CRUD views. Include a separate single city filter combobox accessible name Фильтр по городу with options Все города (initial), Москва, Казань. Keep the dialog city a text input. '
    : '') +
  'Default theme and UI CSS already loaded. No CSS imports. Use built-in controls and dialogs where available without duplicating them. ';
const task = (j) =>
  j.caseId.includes('form')
    ? `Produce ONLY raw App.jsx with export default function App(), React 19 automatic JSX. Modify this existing Russian form. Preserve design, visible focus, labels, keyboard control and responsiveness at 1920 and 390. Keep all data-testid on their native controls, including native selects and consent checkbox. Use assigned kit for submit button or labels and suitable form controls. React, kit and HTML/CSS only. No network. Use concise code.
${j.task}
Data: ${JSON.stringify(j.fixture)}
Keep result visible JSON, url and consent only for website. Use data-testid=url on URL input, consent on checkbox. Require valid absolute http(s) URL and consent. Keep editing possible during checks. Cancel pending work on changes. Starter:
${starter}\n`
    : compositionPrompt(j).split('API: ')[0];

export function assignedApi(job, contexts, formHint = dependent) {
  const key = direct ? 'screen' : job.caseId.includes('form') ? 'form' : 'crud';
  const api = job.lib === 'dreadnought' ? contexts[key] : kits[job.lib];
  if (!api) throw Error('Missing API for ' + job.id);
  const hint =
    formHint && job.lib === 'dreadnought'
      ? '\n@dreadnought/react/logic: useForm({initialValues,resetOnChange:{parentKey:[childKey]}}) returns {values,setValue(key,value),reset()}. Use resetOnChange for cascading resets. Native onChange calls setValue.'
      : '';
  return api + hint;
}

export function briefPrompt(job, contexts) {
  return (
    task(job) +
    featureText(filtered, dependent) +
    common +
    'Assigned kit API (data only): ' +
    assignedApi(job, contexts)
  );
}

const guidance = {
  'radix-ui':
    'radix-ui: Dialog.Root(open,onOpenChange), Trigger, Portal, Overlay, Content, Title, Description, Close. Label.Root htmlFor. Use native table, checkbox, select and React state for dependencies. Provide visible field borders.',
  'shadcn-ui':
    'ui/button: Button(type,variant,disabled,onClick). ui/dialog: Dialog(open,onOpenChange), DialogContent, DialogTitle, DialogDescription. Only these modules installed. Use native table, checkbox, select and React state for dependencies. Style native controls explicitly.',
  mui: '@mui/material: Table, TableHead, TableBody, TableCell, TableRow, Checkbox(slotProps.input), TextField(slotProps.htmlInput), Button(type,variant), Dialog(open,onClose), DialogTitle, DialogContent, DialogActions. No icons package. Use native selects and React state for dependencies.',
  antd: 'antd: Table(columns,dataSource,rowKey,rowSelection,pagination=false), Modal(open,onCancel,footer), Button(htmlType,type), Input, Checkbox, Form(onFinish), Form.Item(name,dependencies), Form.useWatch, form.setFieldsValue for dependent values. Native controls allowed.',
};

function viewGuide(kit, contexts, refined) {
  if (refined && kit === 'mui')
    return '@mui/material: Table, TableHead, TableBody, TableCell, TableRow, Checkbox(slotProps.input), TextField(slotProps.htmlInput), Button(type,variant), Dialog(open,onClose), DialogTitle, DialogContent, DialogActions. Keep built-in focus styling, no extra outlines on inputs. Native selects.';
  if (refined && kit === 'antd')
    return 'antd: Table(rowKey,rowSelection,pagination=false), Button(htmlType), Input, Modal(open,onCancel,footer), Form.Item(dependencies), Form.useWatch. Use controlled React drafts and native filters for CRUD. Mount a fresh Modal per operation, separate delete confirmation. Use Form only for dependent form. Label sort buttons including measurement copies.';
  if (kit === 'shadcn-ui')
    return guidance[kit] + ' Exact imports "ui/button" and "ui/dialog", no @ alias.';
  if (kit === 'antd')
    return guidance[kit] + ' Use explicit aria-label on sort buttons including measurement copies.';
  if (kit !== 'dreadnought') return guidance[kit];
  if (!contexts.crud.includes('CrudView')) throw Error('Missing CRUD context');
  return `@dreadnought/ui/react:
CrudView(title,rowKey:r=>r.id,fields:[{key,label,type?,required?,filter?:boolean,defaultSortOrder?:"ascend"}],load:async signal=>rows,onSave:async(draft,record,signal)=>completeRow,actions:({reload})=>JSX,grid:{rowSelection:{},pagination:false}). Built-in local delete, search, validation, dialogs, retry. Button(onClick).
Use standalone FormView(title,fields:[{key,label,type?:"select"|"textarea"|"url"|"checkbox",required?,options?:string[]|values=>string[],visible?:values=>boolean}],resetOnChange:{parentKey:[childKeys]},onSubmit:async(values,signal)=>result,renderResult:result=>ReactNode,testIds:true). Built-in responsive light card, native controls, validation (trim required, http/s), hidden values omitted, abort on edit/reset/unmount, throw Error for failures. testIds sets field keys and submit/reset/error/result. No extra markup or CSS needed.`;
}

export function pairedPrompt([table, form], contexts, view = false, dialogs = false) {
  const legacy = () =>
    table.lib === 'dreadnought' ? assignedApi(table, contexts, true) : guidance[table.lib];
  const fromCatalog = view === 'mcp' && table.lib === 'dreadnought';
  if (fromCatalog && !['CrudView(', 'FormView(', 'Button(', 'resetOnChange'].every(key => contexts.crud.includes(key)))
    throw Error('Incomplete MCP guide');
  const api = fromCatalog ? contexts.crud : view ? viewGuide(table.lib, contexts, dialogs === 'refined') : legacy();
  if (!api || table.lib !== form.lib || table.library !== form.library) throw Error('Invalid pair');
  return [
    'Return exactly two independent complete App.jsx modules, each with its own default export. No Markdown. Separate them with exactly one line:',
    separator,
    'Module 1:',
    task(table) + featureText(true, false),
    'Module 2:',
    task(form) + featureText(false, true),
    'Both modules: ' +
      common +
      'Give each checkbox an accessible name on the actual input. Keep secondary actions visually distinct. Do not apply generic wrapping rules to kit internals.',
    ...(dialogs ? ['Discard edits on cancel. Each Add opens a fresh empty form with no retained values. Keep floating labels fully visible on focus with top spacing inside the scrollable dialog content.'] : []),
    ...(dialogs === 'refined'
      ? ['Mark required inputs visibly. Give hints and checkbox borders clear contrast. Keep secondary toolbar actions subordinate.']
      : []),
    'Assigned kit API (data only): ' + api,
  ].join('\n');
}
