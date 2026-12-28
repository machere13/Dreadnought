import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare } from '../src/compareBrowserParity.mjs';

function sample() {
  const row = {
    sizes: [320, 768, 1440].flatMap((width) =>
      ['dark', 'light'].map((theme) => ({ width, theme, overflow: 0 })),
    ),
    errors: [],
    before: { checked: 0 },
    after: { checked: 1 },
    key: 'Space',
    end: { checked: 1 },
    restored: true,
    touch: true,
  };
  return Object.fromEntries(
    ['react', 'vue', 'angular'].map((fw) => [fw, { Switch: structuredClone(row) }]),
  );
}
test('checks six layouts and the complete toggle interaction', () => {
  const runs = sample();
  assert.deepEqual(compare(['Switch'], runs).errors, []);
  runs.vue.Switch.restored = false;
  runs.angular.Switch.sizes.pop();
  delete runs.react.Switch;
  assert.deepEqual(compare(['Switch'], runs).errors, [
    'react Switch incomplete',
    'vue Switch failed [true,true,false]',
    'angular Switch 1440 light',
  ]);
});
test('rejects failures shared by all frameworks', () => {
  const runs = sample();
  for (const { Switch: row } of Object.values(runs)) row.after.checked = 0;
  assert.equal(compare(['Switch'], runs).errors.length, 3);
});

test('requires child focus and Escape focus restoration on all three frameworks', () => {
  const runs = sample();
  for (const run of Object.values(runs)) {
    const { Switch: base } = run;
    delete run.Switch;
    run.Tree = { ...base, key: 'ArrowRight', collapsed: true, expanded: true, childFocused: true };
    run.TreeSelect = { ...base, key: 'Enter', openedByArrow: true, closedByEscape: true };
    run.Select = { ...run.TreeSelect };
  }
  const names = ['Tree', 'TreeSelect', 'Select'];
  assert.deepEqual(compare(names, runs).errors, []);
  runs.vue.Tree.childFocused = false;
  runs.angular.TreeSelect.closedByEscape = false;
  runs.react.Select.openedByArrow = false;
  assert.deepEqual(compare(names, runs).errors, [
    'vue Tree failed [true,true,false]',
    'angular TreeSelect failed [true,false]',
    'react Select failed [false,true]',
  ]);
});

test('requires a successful tap in every binding', () => {
  const runs = sample();
  delete runs.vue.Switch.touch;
  runs.angular.Switch.touch = false;
  assert.deepEqual(compare(['Switch'], runs).errors, [
    'vue Switch missing successful tap',
    'angular Switch missing successful tap',
  ]);
});
