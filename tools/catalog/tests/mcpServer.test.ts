// @vitest-environment node
import {afterAll, beforeAll, describe, expect, it, vi} from 'vitest';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import {spawn, spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createInterface} from 'node:readline';
import {makeCatalog} from './queryFixtures';
import {loadCatalog} from '../src/query/loadCatalog.mjs';
import {executeQuery} from '../src/query/executeQuery.mjs';
import {createContext} from '../src/compiler.mjs';
import {generateCatalog} from '../src/generateCatalog.mjs';
import {readMetadata} from '../src/metadata.mjs';
import {components, packages} from '../src/config.mjs';

const serverPath = fileURLToPath(new URL('../src/mcp.mjs', import.meta.url));
const repoRoot = fileURLToPath(new URL('../../../', import.meta.url));
vi.setConfig({testTimeout: 120_000, hookTimeout: 120_000});
let projectPath: string;
let catalogPath: string;
beforeAll(() => {
  projectPath = mkdtempSync(path.join(tmpdir(), 'dreadnought mcp client '));
  catalogPath = path.join(projectPath, 'catalog with spaces.json');
  writeFileSync(catalogPath, JSON.stringify(makeCatalog()));
  writeFileSync(path.join(projectPath, 'package.json'), JSON.stringify({name: 'consumer'}));
  const pkg = path.join(projectPath, 'node_modules', '@dreadnought', 'ui');
  mkdirSync(pkg, {recursive: true});
  writeFileSync(path.join(pkg, 'package.json'), JSON.stringify({name: '@dreadnought/ui', version: '0.1.0'}));
});
afterAll(() => rmSync(projectPath, {recursive: true, force: true}));

async function withClient(catalog: string, project: string, use: (client: Client) => Promise<void>) {
  const client = new Client({name: 'catalog-test', version: '1.0.0'});
  const transport = new StdioClientTransport({command: process.execPath,
    args: [serverPath, '--catalog', catalog, '--project', project]});
  try {
    await client.connect(transport);
    await use(client);
  } finally {
    await client.close();
  }
}
function install(name: string, version: string) {
  const dir = path.join(projectPath, 'node_modules', ...name.split('/'));
  mkdirSync(dir, {recursive: true});
  writeFileSync(path.join(dir, 'package.json'), JSON.stringify({name, version}));
}
function replyPayload(reply: any) {
  expect(reply.content).toHaveLength(1);
  expect(reply.content[0].type).toBe('text');
  expect(JSON.parse(reply.content[0].text)).toEqual(reply.structuredContent);
  return reply.structuredContent as any;
}

describe('local MCP stdio server', () => {
  it('selects a composition recipe through the real MCP schema',async()=>{
    const catalog=makeCatalog();
    catalog.entries[0].bindings[0].examples.push({id:'dialog-trigger',summary:'Retained trigger',code:'<Button />'} as any);
    writeFileSync(catalogPath,JSON.stringify(catalog));
    try {
      await withClient(catalogPath,projectPath,async client=>{
        const reply=await client.callTool({name:'dreadnought_context',arguments:{components:['Button'],recipe:'dialog-trigger'}});
        expect(reply.isError).toBeUndefined();
        expect(replyPayload(reply)).toMatchObject({compatibility:{status:'compatible'},result:{items:[{example:{id:'dialog-trigger'},api:{overloads:expect.any(Array)}}]}});
      });
    } finally {writeFileSync(catalogPath,JSON.stringify(makeCatalog()));}
  });
  it('serves both context formats through real MCP without dropping compatibility', async () => {
    await withClient(catalogPath, projectPath, async client => {
      for (const format of ['usage', 'contract']) {
        const reply = await client.callTool({name:'dreadnought_context',arguments:{components:['Button'],format}});
        expect(reply.isError).toBeUndefined();
        expect(replyPayload(reply)).toMatchObject({compatibility:{status:'compatible'},result:{format}});
      }
    });
  });
  it('keeps stdout empty when startup arguments are invalid', () => {
    const child = spawnSync(process.execPath, [serverPath], {encoding: 'utf8'});
    expect(child.status).toBe(1);
    expect(child.stdout).toBe('');
    expect(child.stderr).toContain('Absolute catalog and project paths are required');
  });
  it('lists five tools and checks the fixed target project', async () => {
    const client = new Client({name: 'catalog-test', version: '1.0.0'});
    const transport = new StdioClientTransport({command: process.execPath,
      args: [serverPath, '--catalog', catalogPath, '--project', projectPath]});
    try {
      await client.connect(transport);
      expect((await client.listTools()).tools.map((tool) => tool.name).sort()).toEqual([
        'dreadnought_check', 'dreadnought_context', 'dreadnought_get', 'dreadnought_list', 'dreadnought_search']);
      const reply = await client.callTool({name: 'dreadnought_check', arguments: {}});
      expect((reply.structuredContent as any).compatibility.status).toBe('compatible');
    } finally {
      await client.close();
    }
  });

  it('emits only JSON-RPC frames on stdout while serving a tool', async () => {
    const child = spawn(process.execPath, [serverPath, '--catalog', catalogPath, '--project', projectPath],
      {stdio: ['pipe', 'pipe', 'ignore']});
    const lines = createInterface({input: child.stdout});
    let checked = false;
    try {
      child.stdin.write(`${JSON.stringify({jsonrpc: '2.0', id: 1, method: 'initialize', params: {
        protocolVersion: '2025-06-18', capabilities: {}, clientInfo: {name: 'stdout-test', version: '1.0.0'},
      }})}\n`);
      for await (const line of lines) {
        const message = JSON.parse(line);
        expect(message.jsonrpc).toBe('2.0');
        if (message.id === 1) {
          expect(message.result.serverInfo.name).toBe('dreadnought-catalog');
          child.stdin.write(`${JSON.stringify({jsonrpc: '2.0', method: 'notifications/initialized'})}\n`);
          child.stdin.write(`${JSON.stringify({jsonrpc: '2.0', id: 2, method: 'tools/call',
            params: {name: 'dreadnought_check', arguments: {}}})}\n`);
        } else if (message.id === 2) {
          expect(message.result.structuredContent.compatibility.status).toBe('compatible');
          checked = true;
          break;
        }
      }
      expect(checked).toBe(true);
    } finally {
      lines.close();
      child.stdin.end();
      child.kill();
    }
  });

  it('exposes list, search and get with payload parity and no injected path', async () => {
    await withClient(catalogPath, projectPath, async (client) => {
      const list = await client.callTool({name: 'dreadnought_list', arguments: {limit: 1}});
      expect(replyPayload(list)).toEqual(executeQuery({operation: 'list', catalogPath, projectPath, options: {limit: 1}}));
      const search = await client.callTool({name: 'dreadnought_search', arguments: {query: 'missing'}});
      expect(replyPayload(search).result.total).toBe(0);
      const get = await client.callTool({name: 'dreadnought_get', arguments: {component: 'Button', binding: 'react-ui', section: 'api'}});
      expect(replyPayload(get).result.binding.importPath).toBe('@dreadnought/ui/react');
      for (const injected of [{projectPath: path.join(projectPath, 'other')}, {catalogPath: path.join(projectPath, 'other.json')}]) {
        expect((await client.callTool({name: 'dreadnought_list', arguments: injected})).isError).toBe(true);
      }
      expect(replyPayload(await client.callTool({name: 'dreadnought_check', arguments: {}})).compatibility.status).toBe('compatible');
    });
  });

  it('rejects invalid filters at the tool boundary', async () => {
    await withClient(catalogPath, projectPath, async (client) => {
      for (const [name, args] of [
        ['dreadnought_list', {limit: 0}],
        ['dreadnought_list', {layer: 1.5}],
        ['dreadnought_get', {component: 'Button', section: 'other'}],
        ['dreadnought_search', {}],
      ] as const) {
        expect((await client.callTool({name, arguments: args})).isError).toBe(true);
      }
    });
  });

  it('checks missing, partial and mismatched installations without caching', async () => {
    await withClient(catalogPath, projectPath, async (client) => {
      const uiManifest = path.join(projectPath, 'node_modules', '@dreadnought', 'ui', 'package.json');
      try {
        rmSync(path.dirname(uiManifest), {recursive: true, force: true});
        const missing = replyPayload(await client.callTool({name: 'dreadnought_check', arguments: {}}));
        expect(missing.compatibility.status).toBe('incompatible');
        expect(missing.compatibility.missing).toContain('@dreadnought/ui');
        const noPackages = replyPayload(await client.callTool({name: 'dreadnought_list', arguments: {}}));
        expect(noPackages.error.code).toBe('NO_PACKAGES');
        install('@dreadnought/core', '0.1.0');
        const partial = replyPayload(await client.callTool({name: 'dreadnought_check', arguments: {}}));
        expect(partial.compatibility.status).toBe('compatible');
        const missingBinding = await client.callTool({name: 'dreadnought_get', arguments: {component: 'Button', binding: 'react-ui', section: 'api'}});
        expect(missingBinding.isError).toBe(true);
        expect(replyPayload(missingBinding).error.code).toBe('MISSING_BINDING_PACKAGE');
        install('@dreadnought/ui', '0.2.0');
        expect(replyPayload(await client.callTool({name: 'dreadnought_check', arguments: {}})).compatibility.mismatches)
          .toEqual([{name: '@dreadnought/ui', expected: '0.1.0', actual: '0.2.0'}]);
        for (const [name, args] of [
          ['dreadnought_list', {}], ['dreadnought_search', {query: 'Button'}],
          ['dreadnought_get', {component: 'Button'}],
        ] as const) {
          const reply = await client.callTool({name, arguments: args});
          expect(reply.isError).toBe(true);
          expect(replyPayload(reply).error.code).toBe('VERSION_MISMATCH');
        }
      } finally {
        rmSync(path.join(projectPath, 'node_modules', '@dreadnought', 'core'), {recursive: true, force: true});
        install('@dreadnought/ui', '0.1.0');
      }
    });
  });

  it('rereads changed and malformed catalog files during one connection', async () => {
    await withClient(catalogPath, projectPath, async (client) => {
      try {
        expect(replyPayload(await client.callTool({name: 'dreadnought_list', arguments: {}})).result.total).toBe(1);
        const modified = makeCatalog();
        modified.entries[0].name = 'RenamedButton';
        writeFileSync(catalogPath, JSON.stringify(modified));
        expect(replyPayload(await client.callTool({name: 'dreadnought_list', arguments: {}})).result.items[0].name).toBe('RenamedButton');
        writeFileSync(catalogPath, '{');
        const invalid = await client.callTool({name: 'dreadnought_list', arguments: {}});
        expect(invalid.isError).toBe(true);
        expect(replyPayload(invalid).error.code).toBe('INVALID_JSON');
        writeFileSync(catalogPath, JSON.stringify(makeCatalog()));
        expect(replyPayload(await client.callTool({name: 'dreadnought_list', arguments: {}})).result.items[0].name).toBe('Button');
      } finally {
        writeFileSync(catalogPath, JSON.stringify(makeCatalog()));
      }
    });
  });
});

describe('generated catalog over MCP', () => {
  let generatedCatalogPath: string;
  it('serves a table and edit dialog brief within 3 KiB', async () => {
    install('@dreadnought/ui', '0.1.0');
    install('@dreadnought/react', '0.1.0');
    install('@dreadnought/themes', '0.1.0');
    await withClient(generatedCatalogPath, projectPath, async client => {
      const components = ['Table', 'Form', 'Select', 'Input', 'Modal'];
      const args = {components, format: 'brief', maxBytes: 3072};
      const response = await client.callTool({name: 'dreadnought_context', arguments: args});
      const {result, compatibility} = replyPayload(response);
      expect(compatibility.status).toBe('compatible');
      expect(result.truncated).toBe(false);
      expect(result.items.map(item => item.name)).toEqual(components);
      const [table, form, select, input, modal] = result.items.map(item => item.api);
      expect(table.columns).toContain('TableColumn');
      expect(table.dataSource).toContain('RecordType');
      expect(form['onSubmit?']).toContain('HTMLFormElement');
      expect(form).not.toHaveProperty('onFinish');
      expect(select['value?']).toBe('string | null');
      expect(select['onValueChange?']).toContain('string | null');
      expect(input['onChange?']).toContain('HTMLInputElement');
      expect(modal.children).toContain('ModalTriggerProps');
      expect(modal.content).toContain('ReactNode');
      expect(Buffer.byteLength(JSON.stringify(response.structuredContent))).toBeLessThanOrEqual(3072);
    });
  });

  it('fits a version-checked directory brief in 2 KiB without expanding grid types', async () => {
    install('@dreadnought/ui', '0.1.0');
    install('@dreadnought/react', '0.1.0');
    install('@dreadnought/themes', '0.1.0');
    await withClient(generatedCatalogPath, projectPath, async client => {
      const args = {components:['CrudView','Button'], format:'brief', maxBytes:2048};
      const reply = await client.callTool({name:'dreadnought_context', arguments:args});
      const {compatibility,result} = replyPayload(reply);
      expect(compatibility.status).toBe('compatible');
      expect(result.apiCoverage).toBe('brief');
      expect(result.truncated).toBe(false);
      const prompt = await client.callTool({name:'dreadnought_context', arguments:{...args, format:'prompt'}});
      expect(prompt.isError).toBeFalsy();
      expect(prompt.structuredContent).toBeUndefined();
      const text = (prompt.content[0] as {text:string}).text;
      expect(text.split('@dreadnought/ui/react')).toHaveLength(2);
      const view = await client.callTool({name:'dreadnought_context', arguments:{components:['FormView'],format:'prompt'}});
      expect(view.isError).toBeFalsy();
      const contract = (view.content[0] as {text:string}).text;
      for (const part of ['FormView(', 'resetOnChange', 'AbortSignal', 'visible?', 'renderResult', 'testIds'])
        expect(contract).toContain(part);
      expect(text).toContain('CrudView(');
      expect(text).toContain('Button(');
      expect(text).toContain('AbortSignal');
      expect(text).not.toContain('catalogRevision');
      expect(Buffer.byteLength(text)).toBeLessThan(Buffer.byteLength(JSON.stringify(reply.structuredContent)));
      expect(result.items[0].api.onSave).toContain('AbortSignal');
      expect(result.items[0].api['actions?']).toContain('reload');
      expect(result.items[1].api['type?']).toContain('submit');
      expect(result.items[0]).not.toHaveProperty('example');
      expect(Buffer.byteLength(JSON.stringify(reply.structuredContent))).toBeLessThanOrEqual(2048);
      const small = await client.callTool({name:'dreadnought_context', arguments:{...args,maxBytes:1024}});
      expect(replyPayload(small).error.code).toBe('BUDGET_TOO_SMALL');
    });
  });
  it('serves all TreeSelect layers, search behavior and compatible Form context', async () => {
    install('@dreadnought/react', '0.1.0');
    await withClient(generatedCatalogPath, projectPath, async client => {
      const overview = await client.callTool({ name: 'dreadnought_get', arguments: { component: 'TreeSelect' } });
      expect(overview.isError).toBeUndefined();
      expect(replyPayload(overview).result.bindings.map((binding: any) => binding.exportName))
        .toEqual([
          'TreeSelectAdapter', 'useTreeSelect', 'TreeSelect',
          'TreeSelectAdapter', 'DnTreeSelect', 'DnTreeSelectAdapter', 'DnTreeSelect',
        ]);
      const context = await client.callTool({ name: 'dreadnought_context', arguments: {
        components: ['TreeSelect', 'Form'], layer: 3, format: 'usage', maxBytes: 16384,
      } });
      expect(context.isError).toBeUndefined();
      expect(replyPayload(context).compatibility.status).toBe('compatible');
      expect(replyPayload(context).result.items.map((item: any) => item.binding.exportName))
        .toEqual(['TreeSelect', 'Form']);
      expect(replyPayload(context).result.items.every((item: any) => item.binding.importPath === '@dreadnought/ui/react')).toBe(true);
      const core = await client.callTool({ name: 'dreadnought_get', arguments: {
        component: 'getTreeSearchRows', binding: 'core', section: 'api',
      } });
      expect(core.isError).toBeUndefined();
      expect(replyPayload(core).result.contracts[0].returnType).toBe('TreeSearchResult<RecordType, Key>');
    });
  });
  beforeAll(() => {
    const catalog = process.env.DREADNOUGHT_TEST_CATALOG
      ? loadCatalog(path.resolve(process.env.DREADNOUGHT_TEST_CATALOG))
      : generateCatalog(createContext(repoRoot, packages), readMetadata(repoRoot, components));
    generatedCatalogPath = path.join(projectPath, 'generated.json');
    writeFileSync(generatedCatalogPath, JSON.stringify(catalog));
    const core = path.join(projectPath, 'node_modules', '@dreadnought', 'core');
    mkdirSync(core, {recursive: true});
    writeFileSync(path.join(core, 'package.json'), JSON.stringify({name: '@dreadnought/core', version: '0.1.0'}));
  });
  it('resolves compound exports and respects explicit response budgets', async () => {
    install('@dreadnought/react', '0.1.0');
    install('@dreadnought/ui', '0.1.0');
    await withClient(generatedCatalogPath, projectPath, async client => {
      const context = (args: Record<string, unknown>) =>
        client.callTool({name: 'dreadnought_context', arguments: args});
      const group = await context({components: ['Avatar.Group'], properties: {'Avatar.Group': ['maxCount']}});
      expect(replyPayload(group).result.items[0]).toMatchObject({
        name: 'Avatar.Group', binding: {exportName: 'Avatar', propertyPath: ['Group']},
        api: {defaults: {maxCount: 3}},
      });
      const adapters = await context({components: ['Button', 'Avatar.Group', 'Table.Cell'], layer: 2});
      const items = replyPayload(adapters).result.items;
      expect(items.map((item: any) => item.binding.exportName))
        .toEqual(['ButtonAdapter', 'AvatarGroupAdapter', 'TableAdapter']);
      expect(items[1].binding).not.toHaveProperty('propertyPath');
      expect(items[2].binding.propertyPath).toEqual(['Cell']);
      expect(items[2].parts).toEqual([]);
      const table = await context({components: ['Table']});
      expect(replyPayload(table).result.items[0].parts.length).toBeGreaterThan(0);
      expect(Buffer.byteLength(JSON.stringify(replyPayload(table)))).toBeLessThanOrEqual(32768);
      expect((await context({components: ['Table'], maxBytes: 16384})).isError).toBe(true);
    });
  });
  it('serves Radar adapter and ready UI contracts through real MCP', async () => {
    install('@dreadnought/react', '0.1.0');
    await withClient(generatedCatalogPath, projectPath, async client => {
      const overview = replyPayload(await client.callTool({ name: 'dreadnought_get', arguments: { component: 'RadarChart' } })).result;
      expect(overview.bindings.map((binding: any) => binding.id)).toEqual([
        'react-adapter', 'react-adapter-plot', 'react-adapter-legend', 'react-adapter-table', 'react-adapter-context',
        'react-ui', 'react-ui-plot', 'react-ui-legend', 'react-ui-table', 'react-ui-context',
        'vue-adapter', 'vue-ui', 'angular-adapter', 'angular-ui',
      ]);
      const api = await client.callTool({ name: 'dreadnought_get', arguments: { component: 'RadarChart', binding: 'react-adapter', section: 'api' } });
      expect(api.isError).toBeUndefined();
      for (const variant of replyPayload(api).result.contracts[0].variants) {
        expect(variant.properties).toContainEqual(expect.objectContaining({ name: 'label', optional: false }));
      }
      const context = await client.callTool({ name: 'dreadnought_context', arguments: { components: ['RadarChart'], layer: 2, maxBytes: 16384 } });
      expect(context.isError).toBeUndefined();
      expect(replyPayload(context).result.apiCoverage).toBe('library');
      expect(Buffer.byteLength(JSON.stringify(replyPayload(context)), 'utf8')).toBeLessThanOrEqual(16384);
      expect(replyPayload(context).result.items[0]).toMatchObject({ binding: { importPath: '@dreadnought/react/unstyled', exportName: 'RadarChartAdapter' },
        example: { code: expect.stringContaining('RadarChartAdapter label=') } });
    });
  });
  it('serves TimePicker layers and independent time functions through real MCP', async () => {
    install('@dreadnought/react', '0.1.0');
    await withClient(generatedCatalogPath, projectPath, async client => {
      const overview = await client.callTool({ name: 'dreadnought_get', arguments: { component: 'TimePicker' } });
      expect(overview.isError).toBeUndefined();
      expect(replyPayload(overview).result.bindings.map((binding: any) => binding.exportName))
        .toEqual(['TimePickerAdapter', 'useTimePicker', 'TimePicker', 'TimePickerAdapter', 'DnTimePicker', 'DnTimePickerAdapter', 'DnTimePicker']);
      const context = await client.callTool({ name: 'dreadnought_context', arguments: {
        components: ['TimePicker'], layer: 3, format: 'usage', maxBytes: 8192,
      } });
      expect(context.isError).toBeUndefined();
      expect(JSON.stringify(replyPayload(context).result)).toContain('@dreadnought/ui/react');
      const core = await client.callTool({ name: 'dreadnought_get', arguments: {
        component: 'getTimeSelection', binding: 'core', section: 'api',
      } });
      expect(core.isError).toBeUndefined();
      expect(replyPayload(core).result.contracts[0]).toMatchObject({ returnType: 'TimeSelection' });
      const example = await client.callTool({ name: 'dreadnought_context', arguments: {
        components: ['getTimeOptions'], layer: 1, maxBytes: 8192,
      } });
      expect(example.isError).toBeUndefined();
      expect(replyPayload(example).result.items[0]).toMatchObject({
        binding: { importPath: '@dreadnought/core' },
        example: { code: expect.stringContaining('getTimeOptions(') },
      });
    });
  });
  it('serves the Radar domain through real MCP list, API and checked context', async () => {
    await withClient(generatedCatalogPath, projectPath, async client => {
      const list = await client.callTool({ name: 'dreadnought_list', arguments: { kind: 'domain', limit: 50 } });
      expect(list.isError).toBeUndefined();
      expect(replyPayload(list).result.items.map((item: any) => item.name).sort()).toEqual([
        'applyMarkdownCommand', 'buildBarLayout', 'buildLineLayout', 'buildRadarLayout',
        'buildBoxPlotLayout', 'buildCandlestickLayout', 'buildFunnelLayout', 'buildGaugeLayout',
        'buildHeatmapLayout', 'buildHistogram', 'buildPieLayout', 'buildSankeyLayout',
        'buildScatterLayout', 'buildTreemapLayout', 'buildWaterfallLayout',
        'getClosestLinePoint', 'getLinePointAtX', 'isContinuousMarkdownInput', 'safeMarkdownUrl', 'sampleLineLayout',
        'parseCalendarDate', 'assertCalendarDate', 'addCalendarDays', 'addCalendarMonths',
        'getCalendarGrid', 'isCalendarDateAllowed', 'getNextCalendarDate', 'getCalendarRange',
        'searchCalendarDate', 'parseClockTime', 'assertClockTime', 'formatClockTime',
        'isClockTimeAllowed', 'getTimeOptions', 'getTimeSelection',
      ].sort());
      const editorApi = await client.callTool({ name: 'dreadnought_get', arguments: {
        component: 'component:markdown-editor', binding: 'react-adapter', section: 'api' } });
      expect(editorApi.isError).toBeUndefined();
      const editorContract = replyPayload(editorApi).result;
      expect(editorContract.binding).toMatchObject({ layer: 2, exportName: 'MarkdownEditorAdapter', importPath: '@dreadnought/react/unstyled' });
      expect(editorContract.contracts[0].variants[0].properties).toEqual(expect.arrayContaining([
        expect.objectContaining({ name: 'value', optional: true }), expect.objectContaining({ name: 'renderToolbar', optional: true })
      ]));
      const markdown = await client.callTool({ name: 'dreadnought_get', arguments: {
        component: 'domain:apply-markdown-command', binding: 'core', section: 'api' } });
      expect(markdown.isError).toBeUndefined();
      expect(replyPayload(markdown).result.contracts[0]).toMatchObject({ returnType: 'MarkdownDocument',
        parameters: [{ name: 'doc', type: 'MarkdownDocument' }, { name: 'command', type: 'MarkdownCommand' }] });
      const api = await client.callTool({ name: 'dreadnought_get', arguments: {
        component: 'domain:build-radar-layout', binding: 'core', section: 'api' } });
      expect(api.isError).toBeUndefined();
      expect(replyPayload(api).result.contracts[0]).toMatchObject({ returnType: 'RadarLayout',
        parameters: [{ name: 'options', type: 'RadarLayoutOptions', optional: false }] });
      const context = await client.callTool({ name: 'dreadnought_context', arguments: {
        components: ['buildRadarLayout'], layer: 1, maxBytes: 8192 } });
      expect(context.isError).toBeUndefined();
      const item = replyPayload(context).result.items[0];
      expect(item).toMatchObject({ kind: 'domain', binding: { importPath: '@dreadnought/core' },
        example: { id: 'usage', code: expect.stringContaining('buildRadarLayout({') } });
      expect(item.constraints.join(' ')).toContain('TypeError');
      expect((await client.callTool({ name: 'dreadnought_list', arguments: { kind: 'unknown' } })).isError).toBe(true);
    });
  });
  it('discovers core capabilities by kind and returns signatures and composition examples', async () => {
    await withClient(generatedCatalogPath, projectPath, async client => {
      const actions = await client.callTool({name: 'dreadnought_list', arguments: {kind: 'action', layer: 1}});
      expect(actions.isError).toBeUndefined();
      expect(replyPayload(actions).result.items.map((item: any) => item.name).sort()).toEqual(['copy', 'download', 'guardClosingClick', 'pickFiles', 'readClipboard']);
      const search = await client.callTool({name: 'dreadnought_search', arguments: {query: 'getSelectionValue', kind: 'behavior'}});
      expect(search.isError).toBeUndefined();
      expect(replyPayload(search).result.items[0]).toMatchObject({kind: 'behavior', bindings: [{exportName: 'getSelectionValue', importPath: '@dreadnought/core'}]});
      const context = await client.callTool({name: 'dreadnought_context', arguments: {
        components: ['getSelectionValue', 'getNextEnabledValue', 'readClipboard'], layer: 1, format: 'contract', maxBytes: 16384}});
      expect(context.isError).toBeUndefined();
      expect(replyPayload(context).result.truncated).toBe(false);
      expect(replyPayload(context).result.items[0].contracts).toHaveLength(3);
      expect(replyPayload(context).result.items[2].contracts[0].parameters).toEqual([]);
      const overview = replyPayload(await client.callTool({name: 'dreadnought_get', arguments: {component: 'getSelectionValue'}}));
      expect(overview.result.composesWith).toContain('behavior:get-next-enabled-value');
      const disclosureApi = replyPayload(await client.callTool({name: 'dreadnought_get', arguments: {
        component: 'getDisclosureOpen', binding: 'core', section: 'api'}})).result;
      expect(disclosureApi.contracts[0].parameters[1].values).toEqual(expect.arrayContaining(['open', 'close', 'toggle']));
      expect(disclosureApi.contracts[0].parameters[2].defaults).toEqual({disabled: false});
      const disclosureContext = replyPayload(await client.callTool({name: 'dreadnought_context', arguments: {
        components: ['getDisclosureOpen'], layer: 1, format: 'contract', maxBytes: 8192}})).result;
      expect(disclosureContext.items[0].contracts[0].parameters[2].defaults).toEqual({disabled: false});
    });
  });
  it('preserves ref variants, compound exports, examples and component tokens', async () => {
    await withClient(generatedCatalogPath, projectPath, async (client) => {
      const api = replyPayload(await client.callTool({name: 'dreadnought_get', arguments: {
        component: 'Button', binding: 'react-ui', section: 'api', property: 'ref', includeInherited: true}}));
      const refs = api.result.contracts[0].variants.map((variant: any) => variant.properties[0].type);
      expect(refs).toEqual(expect.arrayContaining([expect.stringContaining('HTMLButtonElement'), expect.stringContaining('HTMLAnchorElement')]));
      const sidebar = replyPayload(await client.callTool({name: 'dreadnought_get', arguments: {
        component: 'Layout', binding: 'react-ui-sidebar', section: 'api'}}));
      expect(sidebar.result.binding.propertyPath).toEqual(['Sidebar']);
      expect(replyPayload(await client.callTool({name: 'dreadnought_get', arguments: {
        component: 'Button', binding: 'react-ui', section: 'examples'}})).result.examples.length).toBeGreaterThan(0);
      expect(replyPayload(await client.callTool({name: 'dreadnought_get', arguments: {
        component: 'Button', section: 'tokens'}})).result.tokens.length).toBeGreaterThan(0);
      expect(replyPayload(await client.callTool({name: 'dreadnought_list', arguments: {framework: 'angular'}})).result.total).toBe(70);
    });
  });
});
