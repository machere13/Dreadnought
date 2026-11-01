// @vitest-environment node
import { afterAll, beforeAll, expect, it } from 'vitest';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { compositionSources } from '../src/sourceExamples.mjs';

const catalog = path.resolve('tools/catalog/dist/catalog.json');
let client: Client;
let temporary: string;

async function connect(project: string) {
  const next = new Client({ name: 'composition-contracts', version: '1.0.0' });
  await next.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ['tools/catalog/src/mcp.mjs', '--catalog', catalog, '--project', project],
    }),
  );
  return next;
}
beforeAll(async () => {
  client = await connect(path.resolve('apps/docs'));
  temporary = mkdtempSync(path.join(os.tmpdir(), 'p09-compositions-'));
});
afterAll(async () => {
  await client?.close();
  if (
    temporary &&
    path.dirname(temporary) === os.tmpdir() &&
    path.basename(temporary).startsWith('p09-compositions-')
  ) {
    rmSync(temporary, { recursive: true, force: true });
  }
});

it.each(compositionSources)('MCP returns exactly the selected source: $id', async (recipe) => {
  const reply = await client.callTool({
    name: 'dreadnought_get',
    arguments: {
      component: recipe.entry,
      binding: recipe.binding,
      section: 'examples',
      example: recipe.id,
    },
  });
  expect(reply.isError).not.toBe(true);
  const payload = reply.structuredContent as any;
  expect(payload.compatibility.status).toBe('compatible');
  expect(payload.result.examples).toHaveLength(1);
  expect(payload.result.examples[0]).toMatchObject({
    id: recipe.id,
    docsUrl: recipe.docsUrl,
    code: readFileSync(recipe.source, 'utf8'),
  });
});

it('ready UI context stays scoped and unknown names and examples fail explicitly', async () => {
  const ready = await client.callTool({
    name: 'dreadnought_context',
    arguments: { components: ['Button'], layer: 3 },
  });
  expect(ready.isError).not.toBe(true);
  const result = (ready.structuredContent as any).result;
  expect(result.items).toHaveLength(1);
  expect(result.items[0].binding.importPath).toBe('@dreadnought/ui/react');
  expect(JSON.stringify(result)).not.toContain('@dreadnought/core');
  for (const [component, example, code] of [
    ['MissingComponent', 'inline-edit-text', 'UNKNOWN_COMPONENT'],
    ['useInlineEdit', 'missing-example', 'UNKNOWN_EXAMPLE'],
  ]) {
    const reply = await client.callTool({
      name: 'dreadnought_get',
      arguments: { component, binding: 'react-logic', section: 'examples', example },
    });
    expect(reply.isError).toBe(true);
    expect((reply.structuredContent as any).error.code).toBe(code);
  }
  const small = await client.callTool({
    name: 'dreadnought_context',
    arguments: { components: ['Select'], maxBytes: 1024 },
  });
  const payload = small.structuredContent as any;
  expect(small.isError ? payload.error.code === 'BUDGET_TOO_SMALL' : payload.result.truncated).toBe(
    true,
  );
});

it('checks all example packages, not only its binding, and preserves version mismatch checks', async () => {
  const project = path.join(temporary, 'consumer');
  const adapter = path.join(project, 'node_modules/@dreadnought/react');
  mkdirSync(adapter, { recursive: true });
  writeFileSync(path.join(project, 'package.json'), JSON.stringify({ name: 'consumer' }));
  const versions = JSON.parse(readFileSync(catalog, 'utf8')).packageVersions;
  for (const version of [versions['@dreadnought/react'], '0.0.0']) {
    writeFileSync(
      path.join(adapter, 'package.json'),
      JSON.stringify({ name: '@dreadnought/react', version }),
    );
    const consumer = await connect(project);
    try {
      const reply = await consumer.callTool({
        name: 'dreadnought_get',
        arguments: {
          component: 'useInlineEdit',
          binding: 'react-logic',
          section: 'examples',
          example: 'inline-edit-select',
        },
      });
      expect(reply.isError).toBe(true);
      expect((reply.structuredContent as any).error.code).toBe(
        version === '0.0.0' ? 'VERSION_MISMATCH' : 'MISSING_BINDING_PACKAGE',
      );
    } finally {
      await consumer.close();
    }
  }
});
