import assert from 'node:assert/strict';
export const field = { key: 'name', label: 'Имя', required: true };
export const fields = [
  field,
  { key: 'kind', label: 'Тип', options: ['A', 'B'] },
  { key: 'note', label: 'Комментарий', when: { key: 'kind', value: 'A' } },
];
export function recordHarness() {
  const requests = [],
    submitted = [],
    changes = [];
  let attempts = 0;
  const load = (state, signal) =>
    new Promise((resolve) => requests.push({ state, signal, resolve }));
  const save = async () => {
    if (!attempts++) throw Error('Повторите попытку');
  };
  return { load, requests, save, submitted, changes, field, fields };
}
export async function verifyRecords(root, h, remove) {
  const win = root.ownerDocument.defaultView;
  const tick = () => new Promise((resolve) => setTimeout(resolve, 0));
  const [form, view] = root.querySelectorAll('form');
  const fill = (input, value) => {
    input.value = value;
    input.dispatchEvent(new win.Event('input', { bubbles: true }));
  };
  const submit = (form) => form.querySelector('[type=submit]').click();
  submit(form);
  const name = form.querySelector('input');
  assert.equal(root.ownerDocument.activeElement, name);
  assert.equal(name.getAttribute('aria-invalid'), 'true');
  fill(name, 'Анна');
  form.reset();
  assert.equal(name.value, '');
  fill(name, 'Марк');
  submit(form);
  assert.deepEqual(h.submitted.pop(), { name: 'Марк' });
  await remove();
  assert.equal(form.querySelector('input'), null);
  submit(form);
  assert.deepEqual(h.submitted.pop(), {});
  fill(view.querySelector('input'), 'Запись');
  const select = view.querySelector('select'),
    note = view.querySelector('[name=note]');
  fill(select, 'A');
  fill(note, 'Текст');
  fill(select, 'B');
  assert.equal(note.disabled, true);
  assert.equal(note.value, '');
  submit(view);
  await tick();
  assert.match(view.textContent, /Повторите попытку/);
  submit(view);
  await tick();
  assert.deepEqual(h.submitted.pop(), { name: 'Запись', kind: 'B' });
  const search = root.querySelector('[name=query]');
  assert.equal(search.type, 'search');
  fill(search, 'new');
  await tick();
  assert.equal(h.requests[0].signal.aborted, true);
  assert.equal(h.requests.at(-1).state.query, 'new');
  const data = (name) => ({ rows: [{ id: 1, name }], total: 2 });
  h.requests.at(-1).resolve(data('Текущий'));
  await tick();
  h.requests[0].resolve(data('Старый'));
  await tick();
  assert.equal(root.querySelector('tbody').textContent, 'Текущий');
  root.querySelector('tbody input').click();
  assert.deepEqual(h.changes.pop(), [1]);
  root.querySelector('th button').click();
  await tick();
  assert.equal(h.requests.at(-1).state.order, 'ascend');
  h.requests.at(-1).resolve(data('Результат'));
  await tick();
  Array.from(root.querySelectorAll('button'))
    .find((b) => b.textContent === 'Далее')
    .click();
  await tick();
  assert.equal(h.requests.at(-1).state.page, 2);
  fill(search, 'other');
  await tick();
  assert.equal(h.requests.at(-1).state.page, 1);
  assert.equal(h.requests.at(-1).state.order, 'ascend');
}
