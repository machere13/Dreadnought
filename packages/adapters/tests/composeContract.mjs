import assert from 'node:assert/strict';
export const demoSource =
  '# План\n\n- **Файл**\n- [Сайт](https://example.org)\n\n[bad](javascript:alert(1))\n\n<script>alert(1)</script>\n\n`код`';
export async function verifyCompose(root, flush, changes, requests) {
  const win = root.ownerDocument.defaultView;
  const by = (label) => root.querySelector('[aria-label="' + label + '"]');
  const key = (el, key, ctrlKey = false) =>
    el.dispatchEvent(
      new win.KeyboardEvent('keydown', { key, ctrlKey, bubbles: true, cancelable: true }),
    );
  const fill = (el, text) => {
    el.value = text;
    el.dispatchEvent(new win.Event('change', { bubbles: true }));
  };
  by('Открыть календарь').click();
  assert.ok(by('2028-02-29'));
  assert.ok(by('2028-03-01').disabled);
  by('2028-02-29').click();
  key(by('2028-02-29'), 'ArrowRight');
  assert.equal(root.ownerDocument.activeElement, by('2028-03-02'));
  by('2028-03-02').click();
  await flush();
  assert.equal(changes.at(-1), '2028-02-29/2028-03-02');
  assert.equal(by('Дата — конец').value, '2028-03-05');
  fill(by('Дата'), '2027-02-29');
  assert.equal(by('Дата').getAttribute('aria-invalid'), 'true');
  for (const text of ['11:30', '09:07']) {
    fill(by('Время'), text);
    assert.equal(by('Время').getAttribute('aria-invalid'), 'true');
  }
  fill(by('Время'), '00:00');
  assert.equal(changes.at(-1), '00:00:00');
  await flush();
  by('Выбрать время').click();
  assert.equal(root.querySelectorAll('[role=listbox]')[1].children.length, 4);
  key(root.querySelector('[role=option]'), 'Escape');
  by('Время').closest('[data-slot=field]').querySelector('button').click();
  assert.equal(changes.at(-1), '');
  const input = root.querySelector('[type=file]');
  Object.defineProperty(input, 'files', { value: [new win.File(['x'], 'bad.exe')] });
  input.dispatchEvent(new win.Event('change'));
  assert.match(root.textContent, /Недопустимый формат/);
  const drop = new win.Event('drop', { cancelable: true });
  Object.assign(drop, { dataTransfer: { files: [new win.File(['x'], 'ok.pdf')] } });
  input.parentElement.dispatchEvent(drop);
  const action = () => root.querySelector('[data-slot=item] button');
  assert.equal(action().textContent, 'Отменить');
  action().click();
  assert.ok(requests[0].signal.aborted);
  action().click();
  requests[1].reject(new Error('Offline'));
  await Promise.resolve();
  assert.match(root.textContent, /Offline/);
  action().click();
  requests[2].resolve();
  await Promise.resolve();
  assert.match(root.textContent, /Загружен/);
  action().click();
  input.parentElement.dispatchEvent(drop);
  assert.equal(requests[3].signal.aborted, false);
  assert.equal(root.querySelectorAll('li strong').length, 1);
  assert.equal(root.querySelectorAll('a[href]').length, 1);
  assert.equal(root.querySelector('a[href]').getAttribute('href'), 'https://example.org');
  assert.equal(root.querySelector('a:not([href])').textContent, 'bad');
  assert.doesNotMatch(root.textContent, /alert\(1\)/);
  assert.equal(root.querySelector('code').textContent, 'код');
  assert.ok(root.querySelector('h1'));
  assert.ok(!root.querySelector('script'));
  const edit = root.querySelector('textarea');
  edit.setSelectionRange(0, 4);
  key(edit, 'b', true);
  assert.equal(edit.value, '**План**');
  key(edit, 'z', true);
  assert.equal(edit.value, 'План');
  key(edit, 'y', true);
  root
    .querySelector('[data-ui=markdown-editor-panels]')
    .previousElementSibling.querySelector('button:last-child')
    .click();
  assert.equal(root.querySelector('[data-ui=markdown-editor-preview] strong').textContent, 'План');
}

export const editorSettings = {
  label: 'Body',
  defaultValue: '**First**',
  historyLimit: 1,
  defaultPreview: 'live',
  invalid: true,
};
export async function verifyEditor(root, update, events) {
  const area = root.querySelector('textarea'),
    preview = root.querySelector('[data-ui=markdown-editor-preview]'),
    win = root.ownerDocument.defaultView;
  const action = (key) => root.querySelector('[data-command=' + key + ']');
  assert.equal(preview.querySelector('strong').textContent, 'First');
  assert.equal(area.getAttribute('aria-invalid'), 'true');
  assert.ok(area.closest('[data-invalid]'));
  for (const text of ['Second', 'Third']) {
    area.value = text;
    area.dispatchEvent(new win.Event('input', { bubbles: true }));
    await update({});
    assert.equal(preview.textContent, text);
  }
  action('undo').click();
  assert.equal(area.value, 'Second');
  assert.equal(action('undo').disabled, true);
  action('preview').click();
  await update({});
  assert.equal(area.parentElement.hidden, true);
  assert.deepEqual(events.splice(0), ['Second', 'Third', 'Second', 'preview']);
  await update({ preview: 'live', readOnly: true });
  assert.equal(area.readOnly, true);
  assert.equal(action('bold').disabled, true);
  action('edit').click();
  await update({});
  assert.equal(preview.hidden, false);
  assert.deepEqual(events.splice(0), ['edit']);
  await update({ preview: 'edit', readOnly: false });
  assert.equal(preview.hidden, true);
  assert.equal(action('redo').disabled, false);
  action('redo').click();
  assert.equal(area.value, 'Third');
  await update({ disabled: true });
  assert.equal(action('preview').disabled, true);

  await update({
    disabled: false,
    toolbar: false,
    allowClear: true,
    clearLabel: 'Reset',
    showCount: true,
    minRows: 3,
    maxRows: 4,
    autoSize: true,
    labels: { bold: 'Strong', toolbar: 'Format', uploadError: 'Invalid' },
  });
  const toolbar = action('bold').closest('[role=group]');
  assert.equal(toolbar.hidden, true);
  assert.equal(toolbar.getAttribute('aria-label'), 'Format');
  assert.equal(action('bold').textContent, 'Strong');
  assert.equal(area.rows, 3);
  const clear = root.querySelector('[data-slot=clear]');
  assert.equal(clear.getAttribute('aria-label'), 'Reset');
  clear.click();
  assert.equal(area.value, '');
  assert.equal(root.querySelector('[data-slot=count]').textContent, '0');
  assert.equal(clear.hidden, true);
  assert.equal(root.ownerDocument.activeElement, area);
  await update({ toolbar: true });
  action('undo').click();
  assert.equal(area.value, 'Third');
  assert.equal(root.querySelector('[data-slot=count]').textContent, '5');
  area.setSelectionRange(0, 5);
  action('strikethrough').click();
  assert.equal(area.value, '~~Third~~');
  action('undo').click();
  const selectFile = async () => {
    action('image').click();
    const picker = root.ownerDocument.querySelector('input[type=file][accept="image/*"]');
    Object.defineProperty(picker, 'files', {
      value: [new win.File(['x'], 'a.png', { type: 'image/png' })],
    });
    picker.dispatchEvent(new win.Event('change'));
    await new Promise((r) => setTimeout(r, 0));
  };
  await update({ uploadImage: async () => 'javascript:alert(1)' });
  await selectFile();
  assert.equal(root.querySelector('[role=alert]').textContent, 'Invalid');
  assert.equal(area.value, 'Third');
  let release, signal;
  await update({
    uploadImage: (_, ctx) => {
      signal = ctx.signal;
      return new Promise((r) => {
        release = r;
      });
    },
  });
  await selectFile();
  area.value = 'Changed';
  area.dispatchEvent(new win.Event('input'));
  assert.equal(signal.aborted, true);
  release('/stale.png');
  await update({});
  assert.equal(area.value, 'Changed');
  await update({ uploadImage: async () => '/new.png', preview: 'live' });
  await selectFile();
  assert.match(area.value, /new.png/);
  assert.equal(preview.querySelector('img').getAttribute('src'), '/new.png');
  const original = root.querySelectorAll('[data-command]').length;
  await update({
    preview: 'live',
    renderPreview: (v) => '<em>' + v + '</em>',
    renderToolbar: (c) => [c.bold],
  });
  assert.equal(preview.textContent, '<em>' + area.value + '</em>');
  assert.equal(preview.children.length, 0);
  assert.equal(root.querySelectorAll('[data-command]').length, 1);
  await update({ preview: 'live', renderPreview: undefined, renderToolbar: undefined });
  assert.equal(root.querySelectorAll('[data-command]').length, original);
  assert.equal(preview.querySelector('img').getAttribute('src'), '/new.png');
}
