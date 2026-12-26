import { expect, it } from 'vitest';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import path from 'node:path';

it.each(['vue', 'angular'])(
  'serves %s through MCP without React fallback',
  async (framework) => {
    const client = new Client({ name: 'adapter-test', version: '1' });
    await client.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: [
          'tools/catalog/src/mcp.mjs',
          '--catalog',
          path.resolve('tools/catalog/dist/catalog.json'),
          '--project',
          path.resolve('examples', framework),
        ],
      }),
    );
    const call = (name: string, args: Record<string, unknown>) =>
      client.callTool({ name: 'dreadnought_' + name, arguments: { framework, ...args } });
    try {
      const { tools } = await client.listTools();
      const list = tools.find((t) => t.name === 'dreadnought_list');
      expect(JSON.stringify(list?.inputSchema.properties?.framework)).toContain(
        'vue or angular for component adapters and UI',
      );
      expect((await call('list', {})).structuredContent).toMatchObject({ result: { total: 70 } });
      const components = [
        'Button',
        'Switch',
        'Pagination',
        'Input',
        'TextArea',
        'Checkbox',
        'Radio',
        'Select',
        'Icon',
        'Loader',
      ];
      for (const layer of [2, 3]) {
        const result = await call('context', { components, layer, maxBytes: 32768 });
        expect(result.structuredContent).toMatchObject({
          result: {
            items: components.map((name) => ({
              name,
              binding: { id: framework + (layer === 3 ? '-ui' : '-adapter') },
              example: {
                code: expect.stringContaining(framework === 'vue' ? '<template>' : '@Component'),
              },
            })),
          },
        });
      }
      for (const layer of [2, 3]) {
        for (const names of [
          ['FunnelChart', 'Gauge', 'Sankey', 'Treemap'],
          ['RadarChart', 'Heatmap', 'BoxPlot', 'CandlestickChart', 'WaterfallChart'],
          ['BarChart', 'Histogram', 'LineChart', 'ScatterChart', 'PieChart'],
          ['Form.Field', 'Table.Head', 'Table.Body', 'Table.Row', 'Table.HeaderCell', 'Table.Cell'],
          ['Form', 'FormView', 'FilterBar', 'Table', 'DataGrid', 'CrudView'],
          ['DatePicker', 'TimePicker', 'Upload', 'MarkdownPreview', 'MarkdownEditor'],
          ['TreeSelect', 'Cascader', 'Transfer'],
          [
            'Avatar',
            'Badge',
            'Mark',
            'CodeBlock',
            'List',
            'Descriptions',
            'Timeline',
            'Statistic',
            'Avatar.Group',
          ],
          [
            'Layout',
            'Splitter',
            'Toolbar',
            'Card',
            'Breadcrumb',
            'Accordion',
            'Tabs',
            'Steps',
            'Tree',
          ],
          [
            'Checkbox.Group',
            'Radio.Group',
            'Empty',
            'Skeleton',
            'Progress',
            'Alert',
            'Toast',
            'Toast.Viewport',
          ],
          [
            'Tooltip',
            'Popover',
            'Popconfirm',
            'Menu',
            'Dropdown',
            'Modal',
            'Drawer',
            'CommandPalette',
            'FloatingPanel',
            'Slider',
          ],
        ]) {
          const result = await call('context', { components: names, layer, maxBytes: 32768 });
          expect(result.structuredContent).toMatchObject({
            result: {
              items: names.map((name) => ({
                name,
                binding: {
                  exportName:
                    (layer === 3 || framework === 'angular' ? 'Dn' : '') +
                    name.replace('.', '') +
                    (layer === 2 ? 'Adapter' : ''),
                },
              })),
            },
          });
        }
      }
      for (const [component, key] of [
        ['FormView', 'submitAction'],
        ['Table', 'rowSelection'],
        ['DataGrid', 'tableChange'],
        ['Input', 'passwordVisibilityLabels'],
        ['TextArea', 'clearContent'],
        ['BarChart', 'orientation'],
        ['BoxPlot', 'valueLabel'],
        ['Heatmap', 'colorScale'],
        ['ScatterChart', 'formatSize'],
        ['LineChart', 'zoom'],
        ['Table', 'headerRowProps'],
        ['CrudView', 'saveRecord'],
        ['CrudView', 'deleteRecord'],
        ['FilterBar', 'searchLabel'],
        ['Menu', 'openKeysChange'],
        ['Modal', 'mountPolicy'],
        ['Drawer', 'defaultOpen'],
        ['CommandPalette', 'shortcut'],
        ['CommandPalette', 'commandSelected'],
        ['DataGrid', 'expandable'],
        ['DatePicker', 'weekStartsOn'],
        ['TimePicker', 'secondStep'],
        ['Select', 'virtual'],
        ['CodeBlock', 'copyError'],
        ['Splitter', 'resizeEnd'],
        ['TreeSelect', 'expandedKeysChange'],
        ['Cascader', 'openChange'],
        ['MarkdownEditor', 'previewChange'],
        ['Tooltip', 'closeDelay'],
        ['Dropdown', 'defaultOpen'],
        ['Popover', 'openChange'],
        ['Popconfirm', 'pendingLabel'],
      ]) {
        const response = await call('get', { component, section: 'api' });
        expect(response.structuredContent).toMatchObject({
          result: { binding: { framework, layer: 3 } },
        });
        expect(JSON.stringify(response.structuredContent)).toContain(key);
      }
      const api = await call('get', { component: 'Switch', section: 'api' });
      expect(api.structuredContent).toMatchObject({ result: { binding: { framework, layer: 3 } } });
      expect(JSON.stringify(api.structuredContent)).toContain(
        framework === 'vue' ? 'update:modelValue' : 'checkedChange',
      );
      expect(
        (await call('get', { component: 'Switch', section: 'examples', binding: 'react-ui' }))
          .isError,
      ).toBe(true);
      expect((await call('context', { components: ['UnknownChart'] })).isError).toBe(true);
      const prompt = await call('context', { components, maxBytes: 32768, format: 'prompt' });
      expect(prompt.content).toEqual([
        { type: 'text', text: expect.stringContaining('@dreadnought/ui/' + framework) },
      ]);
    } finally {
      await client.close();
    }
  },
  30000,
);
