import { it } from 'vitest';
import assert from 'node:assert/strict';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import * as components from '../src/adapters/vue/index.ts';
import { mergeSlotClasses } from '../src/index.ts';

it('appends classes without mutating defaults', () => {
  const base = { root: 'base', button: 'page' };
  assert.deepEqual(mergeSlotClasses(base, { button: 'custom' }), {
    root: 'base',
    button: 'page custom',
  });
  assert.equal(base.button, 'page');
});
const fixtures = {
  CodeBlock: { code: 'let a = 1' },
  Card: { title: 'Title' },
  Breadcrumb: { items: [{ value: 'home', label: 'Home' }], label: 'Path' },
  DatePicker: { label: 'Date' },
  TimePicker: { label: 'Time' },
  Upload: { label: 'Files' },
  Tree: { items: [{ value: '1', label: 'Item' }], label: 'Tree' },
  TreeSelect: { items: [{ value: '1', label: 'Item' }], label: 'Items' },
  Pagination: { total: 42 },
};
for (const [name, props] of Object.entries(fixtures)) {
  it('renders ' + name + ' with custom slot classes', async () => {
    const app = createSSRApp({
      render: () =>
        h(components[('Dn' + name) as keyof typeof components] as import('vue').Component, {
          ...props,
          slotClassNames: { root: 'custom-root' },
        }),
    });
    const html = await renderToString(app);
    assert.match(html, /<[a-z]/i, name + ' returned no markup');
    assert.doesNotMatch(html, /slotclassnames=/i);
  });
}

for (const [component, props] of [
  [components.DnCheckbox, { modelValue: true }],
  [components.DnRadio, { modelValue: 'a', value: 'a', name: 'group' }],
  [components.DnSwitch, { modelValue: true }],
] as const) {
  it('keeps the built-in label and indicator for ' + component.name, async () => {
    const app = createSSRApp({
      render: () =>
        h(
          component as import('vue').Component,
          {
            ...props,
            slotProps: {
              label: { className: 'custom-label', title: 'Choose' },
              indicator: { id: 'custom-mark' },
            },
          },
          () => 'Choice',
        ),
    });
    const html = await renderToString(app);
    assert.match(html, /<label[^>]*title="Choose"/);
    assert.match(html, /<label[^>]*class="[^"]*custom-label/);
    assert.match(html, /<span[^>]*id="custom-mark"/);
    assert.match(html, /<input[^>]*data-slot="control"/);
  });
}

it('renders a decorative Mark with an explicit token color', async () => {
  const html = await renderToString(
    createSSRApp({
      render: () => h(components.DnMark, { shape: 'square', color: 'var(--accent)' }),
    }),
  );
  assert.match(html, /--dreadnought-mark-color:var\(--accent\)/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /data-shape="square"/);
});
