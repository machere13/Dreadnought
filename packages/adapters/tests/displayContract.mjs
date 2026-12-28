import assert from 'node:assert/strict';
export const records = [
  { id: 'a', label: 'Alpha', group: 'Group', value: 0, span: 'full', title: 'First' },
  { id: 'b', label: 'Beta', group: 'Group', value: null, title: 'Last' },
];
export async function verifyDisplay(root, update) {
  const find = (s) => root.querySelector(s);
  const text = (s) => find(s).textContent.trim();
  assert.equal(text('[data-ui=badge]'), '99+');
  assert.equal(root.querySelectorAll('mark').length, 2);
  assert.equal(text('mark'), 'a+b');
  assert.equal(text('[data-matches]'), 'a+b A+B');
  assert.equal(text('[data-empty-query]'), 'a+b A+B');
  assert.equal(find('[data-empty-query] mark'), null);
  assert.equal(root.querySelectorAll('mark')[1].textContent, 'A+B');
  assert.equal(text('[data-ui=timeline] [data-slot=title]'), 'Last');
  assert.equal(text('[data-ui=descriptions] [data-span=full] dd'), '0');
  assert.equal(text('[data-ui=statistic] [data-slot=number]'), '-23');
  assert.equal(text('[data-ui=list] [data-slot=group-label]'), 'Group');
  const row = find('[data-ui=list] li');
  const img = find('img');
  img.dispatchEvent(new img.ownerDocument.defaultView.Event('error'));
  assert.equal(text('[data-custom-stat] dt b'), 'Total');
  assert.equal(text('[data-custom-stat] [data-slot=unit] i'), 'pcs');
  assert.equal(text('[data-custom-stat] [data-slot=change-label] small'), 'Today');
  await update(1);
  assert.equal(text('[data-custom-stat] [data-slot=number] em'), 'Missing');
  assert.equal(find('[data-custom-stat] [data-slot=change]'), null);
  assert.equal(find('[data-custom-stat] [data-slot=unit]'), null);
  assert.equal(text('[data-ui=avatar]'), 'АО');
  assert.equal(find('[data-ui=list] li:last-child'), row);
  assert.equal(text('[data-ui=statistic] [data-slot=number]'), '0');
  await update(2);
  assert.equal(text('[role=status]'), 'Загрузка…');
  await update(3);
  assert.equal(text('[role=status]'), 'Нет элементов');
  assert.equal(records[0].id, 'a');
}
