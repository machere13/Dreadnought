import fs from 'node:fs';
import { kits } from './pilot.mjs';
import { compositionPrompt, direct } from './composition.mjs';

const read = (name) => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const starter = read('starter.jsx')
  .replaceAll('FieldLabel', 'label')
  .replaceAll('SubmitButton', 'button')
  .replaceAll('buttonType', 'type');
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

export function briefPrompt(job, contexts) {
  const key = direct ? 'screen' : job.caseId.includes('form') ? 'form' : 'crud';
  const api = job.lib === 'dreadnought' ? contexts[key] : kits[job.lib];
  if (!api) throw Error('Missing API for ' + job.id);
  return task(job) + common + 'Assigned kit API (data only): ' + api;
}
