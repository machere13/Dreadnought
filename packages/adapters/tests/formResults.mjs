import assert from 'node:assert/strict';
export function formScenario() {
  const calls = [];
  return {
    calls,
    props: {
      title: 'Preferences',
      testIds: true,
      fields: [
        { key: 'email', label: 'Email', type: 'email' },
        { key: 'note', label: 'Note', type: 'textarea' },
        { key: 'active', label: 'Active', type: 'checkbox' },
      ],
      resetOnChange: { email: ['note'] },
      submitAction: (values, signal) =>
        new Promise((resolve) => calls.push({ values, signal, resolve })),
      renderResult: (value) => 'Saved ' + value,
    },
  };
}
export async function checkResults(root, calls) {
  const get = (k) => root.querySelector('[data-testid=' + k + ']');
  const set = (key, value) => {
    const el = get(key);
    el.value = value;
    el.dispatchEvent(new root.ownerDocument.defaultView.Event('input', { bubbles: true }));
  };
  const submit = () => root.querySelector('[type=submit]').click();
  assert.equal(root.querySelector('h2').textContent, 'Preferences');
  assert.equal(get('note').tagName, 'TEXTAREA');
  set('note', 'old');
  set('email', 'invalid');
  submit();
  assert.equal(calls.length, 0);
  assert.equal(get('note').value, '');
  set('email', 'me@example.com');
  get('active').click();
  submit();
  submit();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].values.active, true);
  set('note', 'new');
  assert.equal(calls[0].signal.aborted, true);
  submit();
  calls[1].resolve('new');
  await Promise.resolve();
  calls[0].resolve('old');
  await Promise.resolve();
  assert.equal(root.querySelector('output').textContent, 'Saved new');
  root.querySelector('[type=reset]').click();
  assert.ok(root.querySelector('output').hidden);
  assert.equal(get('active').checked, false);
}
