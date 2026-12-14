import fs from 'node:fs';
import { kits } from './pilot.mjs';
import { compositionPrompt, direct, filtered, dependent } from './composition.mjs';

const read = (name) => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const starter = read('starter.jsx')
  .replaceAll('FieldLabel', 'label')
  .replaceAll('SubmitButton', 'button')
  .replaceAll('buttonType', 'type');
const feature = filtered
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

export function assignedApi(job, contexts) {
  const key = direct ? 'screen' : job.caseId.includes('form') ? 'form' : 'crud';
  const api = job.lib === 'dreadnought' ? contexts[key] : kits[job.lib];
  if (!api) throw Error('Missing API for ' + job.id);
  const hint =
    dependent && job.lib === 'dreadnought'
      ? '\n@dreadnought/react/logic: useForm({initialValues,resetOnChange:{parentKey:[childKey]}}) returns {values,setValue(key,value),reset()}. Use resetOnChange for cascading resets. Native onChange calls setValue.'
      : '';
  return api + hint;
}

export function briefPrompt(job, contexts) {
  return (
    task(job) + feature + common + 'Assigned kit API (data only): ' + assignedApi(job, contexts)
  );
}
