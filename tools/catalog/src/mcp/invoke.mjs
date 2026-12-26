import {briefText} from '../brief.mjs';
import {executeQuery} from '../query/executeQuery.mjs';
import {CatalogQueryError} from '../query/errors.mjs';

export function invokeCatalog(operation, args, config) {
  try {
    const {component, query, ...options} = args;
    const prompt = operation === 'context' && options.format === 'prompt';
    if (prompt) options.format = 'brief';
    const payload = executeQuery({operation, catalogPath: config.catalogPath,
      projectPath: config.projectPath, component, query, options}, config.readCatalog);
    if (prompt) {
      if (payload.compatibility.status !== 'compatible')
        throw new CatalogQueryError('PROJECT_REQUIRED', 'Prompt requires a compatible project');
      return {content: [{type: 'text', text: briefText(payload)}]};
    }
    return {content: [{type: 'text', text: JSON.stringify(payload)}], structuredContent: payload};
  } catch (error) {
    const known = error instanceof CatalogQueryError;
    const payload = {responseVersion: 1, operation, error: {
      code: known ? error.code : 'INTERNAL_ERROR',
      message: known ? error.message : 'Unexpected catalog error',
      details: known ? error.details : {},
    }};
    return {content: [{type: 'text', text: JSON.stringify(payload)}], structuredContent: payload, isError: true};
  }
}
