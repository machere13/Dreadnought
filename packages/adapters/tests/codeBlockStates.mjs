import assert from 'node:assert/strict';
export const blockSettings = {
  code: 'x = 1',
  copyLabels: { copy: 'Save', copied: 'Saved', error: 'Failed' },
};
export async function verifyCopy(root, update, events) {
  const button = root.querySelector('button');
  const previous = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
  const failure = new Error('denied');
  const writes = [];
  let release;
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: async (code) => {
        writes.push(code);
        if (writes.length === 2) throw failure;
        if (writes.length === 3)
          await new Promise((r) => {
            release = r;
          });
      },
    },
  });
  const click = async () => {
    button.click();
    await new Promise((r) => setTimeout(r, 0));
    await update();
  };
  try {
    assert.equal(button.textContent.trim(), 'Save');
    await click();
    assert.equal(button.textContent.trim(), 'Saved');
    assert.deepEqual(events, ['x = 1', true]);
    await click();
    assert.equal(button.textContent.trim(), 'Failed');
    assert.equal(events[2], failure);
    assert.equal(events[3], false);
    await click();
    assert.ok(button.disabled);
    assert.equal(button.getAttribute('aria-busy'), 'true');
    await click();
    assert.equal(writes.length, 3);
    await update('x = 2');
    assert.equal(button.disabled, false);
    release();
    await new Promise((r) => setTimeout(r, 0));
    await update();
    assert.equal(events.length, 4);
    assert.equal(button.textContent.trim(), 'Save');
    await click();
    assert.deepEqual(writes, ['x = 1', 'x = 1', 'x = 1', 'x = 2']);
    assert.deepEqual(events.slice(-2), ['x = 2', true]);
  } finally {
    if (previous) Object.defineProperty(navigator, 'clipboard', previous);
    else delete navigator.clipboard;
  }
}
