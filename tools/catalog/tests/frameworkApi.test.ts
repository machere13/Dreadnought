import { expect, it } from 'vitest';
import { createFrameworkReader } from '../src/frameworkApi.mjs';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

it('reads inherited Angular signals, host aliases and Vue prop spreads from public source', () => {
  const read = createFrameworkReader(process.cwd());
  expect(read('@dreadnought/ui/vue', 'DnSwitch').properties).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ name: 'value', type: 'string | number' }),
      expect.objectContaining({ name: 'blur', type: 'FocusEvent', kind: 'event' }),
    ]),
  );
  const button = read('@dreadnought/ui/angular', 'DnButton');
  expect(button.selector).toContain('button[dnButton]');
  expect(button.properties).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ name: 'iconPosition', kind: 'input' }),
      expect.objectContaining({ name: 'tabindex', kind: 'input' }),
      expect.objectContaining({ name: 'dnActivate', type: 'MouseEvent', kind: 'event' }),
    ]),
  );
  for (const fw of ['vue', 'angular']) {
    const chart = read('@dreadnought/ui/' + fw, 'DnBarChart');
    expect(chart.properties.map((p) => p.name)).toEqual(
      expect.arrayContaining([
        'formatValue',
        'visibleSeries',
        'defaultVisibleSeries',
        'visibilityChange',
      ]),
    );
    const dialog = read('@dreadnought/ui/' + fw, 'DnModal');
    expect(dialog.defaults.closeOnEscape).toBe(true);
    const select = read('@dreadnought/ui/' + fw, 'DnSelect');
    const block = read('@dreadnought/ui/' + fw, 'DnCodeBlock');
    expect(block.properties).toContainEqual(
      expect.objectContaining({ name: 'copyError', type: 'unknown', kind: 'event' }),
    );
    expect(block.properties.map((p) => p.name)).toContain('copyLabels');
    expect(block.properties.filter((p) => p.kind === 'event').map((p) => p.name)).toEqual(
      expect.arrayContaining(['copied', 'copyError', 'copyResult']),
    );
    expect(select.defaults.values).toBeUndefined();
    expect(select.defaults.open).toBeUndefined();
    expect(select.properties.map((p) => p.name)).toEqual(
      expect.arrayContaining(['virtual', 'defaultValue', 'values', 'openChange', 'maxTagCount']),
    );
    for (const component of ['DnTable', 'DnDataGrid', 'DnCrudView']) {
      const grid = read('@dreadnought/ui/' + fw, component);
      expect(grid.properties.map((p) => p.name)).toEqual(
        expect.arrayContaining(['rowSelection', 'expandable', 'summary', 'loading', 'size']),
      );
      expect(grid.defaults.rowHoverable).toBe(true);
    }
    for (const component of ['DnDatePicker', 'DnTimePicker']) {
      const field = read('@dreadnought/ui/' + fw, component);
      expect(field.properties.map((p) => p.name)).toEqual(
        expect.arrayContaining([
          'defaultValue',
          'openChange',
          'open',
          component === 'DnDatePicker' ? 'weekStartsOn' : 'secondStep',
        ]),
      );
      expect(field.defaults.allowClear).toBe(true);
    }
    const pagination = read('@dreadnought/ui/' + fw, 'DnPagination');
    expect(pagination.properties).toContainEqual(
      expect.objectContaining({ name: 'total', type: 'number', optional: false }),
    );
    expect(pagination.defaults.defaultPageSize).toBe(10);
  }
  expect(read('@dreadnought/ui/vue', 'DnSwitch').slots).toEqual(['default']);
  expect(read('@dreadnought/vue/unstyled', 'SwitchAdapter').slots).toContain('indicator');
  expect(() => read('@dreadnought/ui/vue', 'Missing')).toThrow('Missing public export');
}, 60000);

it('reflects source changes without a build or a catalog metadata edit', () => {
  const root = mkdtempSync(join(tmpdir(), 'dn-source-'));
  const directory = join(root, 'packages/ui/src/adapters/vue');
  try {
    mkdirSync(directory, { recursive: true });
    for (const key of ['initial', 'renamed']) {
      writeFileSync(
        join(directory, 'index.ts'),
        `
        declare function defineComponent(options: unknown): unknown;
        const shared = { ${key}: {type: Number, default: 42} };
        export const Probe = defineComponent({props: {...shared}, emits: {changed: (next: string) => true}});
      `,
      );
      const result = createFrameworkReader(root)('@dreadnought/ui/vue', 'Probe');
      expect(result.defaults).toEqual({ [key]: 42 });
      expect(result.properties).toContainEqual(
        expect.objectContaining({ name: 'changed', type: 'string', kind: 'event' }),
      );
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}, 60000);
