import {McpServer} from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import {createCatalogReader} from '../query/loadCatalog.mjs';
import {invokeCatalog} from './invoke.mjs';

const nonempty = z.string().trim().min(1);
const framework = nonempty.optional().describe('react (default for context), vue or angular for component adapters and UI, core for layer 1');
const listShape = {
  kind: z.enum(['component', 'action', 'behavior', 'pattern', 'domain']).optional(),
  family: nonempty.optional(),
  layer: z.number().int().min(1).max(3).optional(),
  framework,
  limit: z.number().int().min(1).max(50).optional(),
  offset: z.number().int().nonnegative().optional(),
};

export function createCatalogMcpServer(paths) {
  const config = {...paths, readCatalog: createCatalogReader()};
  const server = new McpServer({name: 'dreadnought-catalog', version: '0.1.0'}, {capabilities: {tools: {}}});
  server.registerTool('dreadnought_check', {
    annotations: {readOnlyHint: true, destructiveHint: false, openWorldHint: false},
    description: 'Check installed versions of Dreadnought packages against this local catalog',
    inputSchema: z.object({}).strict(),
  }, async () => invokeCatalog('check', {}, config));
  server.registerTool('dreadnought_list', {
    annotations: {readOnlyHint: true, destructiveHint: false, openWorldHint: false},
    description: 'List components, actions, behaviors, patterns or domains with kind filter. Standalone core capabilities use layer 1 and framework core. Checks installed versions.',
    inputSchema: z.object(listShape).strict(),
  }, async (args) => invokeCatalog('list', args, config));
  server.registerTool('dreadnought_search', {
    annotations: {readOnlyHint: true, destructiveHint: false, openWorldHint: false},
    description: 'Search components, standalone actions, behaviors, patterns or domains by name or purpose; narrow with kind. Framework core is layer 1. Checks installed versions.',
    inputSchema: z.object({query: nonempty, ...listShape}).strict(),
  }, async (args) => invokeCatalog('search', args, config));
  server.registerTool('dreadnought_get', {
    annotations: {readOnlyHint: true, destructiveHint: false, openWorldHint: false},
    description: 'Read any catalog entry by name or id; component accepts component, action, behavior, pattern and domain names. Overview includes constraints and composition links. API/examples accept framework for the UI or an explicit binding: core for core capabilities, react-logic for React patterns. Checks installed versions.',
    inputSchema: z.object({
      component: nonempty,
      framework,
      binding: nonempty.optional(),
      section: z.enum(['overview', 'api', 'examples', 'tokens']).optional(),
      property: nonempty.optional(),
      example: nonempty.optional(),
      includeInherited: z.boolean().optional(),
    }).strict(),
  }, async (args) => invokeCatalog('get', args, config));
  server.registerTool('dreadnought_context', {
    annotations: {readOnlyHint: true, destructiveHint: false, openWorldHint: false},
    description: 'Get version-checked component APIs by name or qualified part (Avatar.Group, Table.Cell). Use prompt for compact text only with a compatible project, or format brief for common props of CrudView, Button, Table, Form, FormView, Select, Input and Modal, without examples or tokens. With properties, return just the requested library or inherited props. Otherwise return the library contract, defaults, composition constraints and examples within the byte budget. Common props apply to every union branch; ? means optional.',
    inputSchema: z.object({
      components: z.array(nonempty).min(1).max(10),
      layer: z.number().int().min(1).max(3).optional(),
      framework,
      maxBytes: z.number().int().min(1024).max(32768).optional(),
      includeTokens: z.boolean().optional(),
      properties: z.record(nonempty, z.array(nonempty).min(1).max(32)).optional()
        .describe('Only the named props per component, including inherited props and referenced types. Usage mode without recipe or tokens.'),
      format: z.enum(['usage', 'contract', 'brief', 'prompt']).optional(),
      recipe: nonempty.describe('Optional example id, e.g. controlled-select, dialog-trigger or edit-form. Includes the full selected recipe with API; never silently substitutes a different example.').optional(),
    }).strict(),
  }, async (args) => invokeCatalog('context', args, config));
  return server;
}
