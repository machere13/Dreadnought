import { briefApi } from '../brief.mjs';
import { CatalogQueryError } from './errors.mjs';
import { referencedTypes } from './getEntry.mjs';
import { createHash } from 'node:crypto';

const fail = (code, message, details = {}) => { throw new CatalogQueryError(code, message, details); };
const bytes = (value) => Buffer.byteLength(JSON.stringify(value), 'utf8');

function compactApi(binding, requested) {
  const allTypes = Object.assign({}, ...binding.contracts.map(contract => contract.types ?? {}));
  const selectedTypes = [];
  const found = new Set();
  const defaults = requested
    ? Object.fromEntries(Object.entries(binding.defaults).filter(([name]) => requested.has(name)))
    : binding.defaults;
  const include = property => {
    if (!requested) return property.origin === 'library';
    if (!requested.has(property.name)) return false;
    found.add(property.name);
    selectedTypes.push(property.type);
    return true;
  };
  const overloads = binding.contracts.map(contract => {
    const variants = contract.variants.map(variant => Object.fromEntries(
      variant.properties.filter(include).map(property => [
        property.name + (property.optional ? '?' : ''),
        property.values ? [...property.values.map(value => JSON.stringify(value)),
          ...(property.type.includes('undefined') ? ['undefined'] : [])].join(' | ') : property.type,
      ])));
    const common = Object.fromEntries(Object.entries(variants[0]).filter(([name, type]) =>
      variants.every(variant => variant[name] === type)));
    return {
      parameters: contract.parameters,
      returnType: contract.returnType,
      common,
      variants: variants.map(variant => Object.fromEntries(Object.entries(variant)
        .filter(([name]) => !Object.hasOwn(common, name)))),
    };
  });
  for (const name of requested ?? []) {
    if (!found.has(name)) {
      fail('UNKNOWN_PROPERTY', 'Unknown property on binding', {binding: binding.id, property: name});
    }
  }
  return {
    ...(requested ? {} : {inherited: 'get --section api --include-inherited'}),
    types: requested ? referencedTypes(allTypes, selectedTypes) : allTypes,
    overloads,
    ...(Object.keys(defaults).length ? {defaults} : {}),
  };
}

function primitiveChoices(binding) {
  const properties = new Map();
  for (const property of binding.contracts.flatMap(contract => contract.variants.flatMap(variant => variant.properties))) {
    if (property.origin !== 'library') continue;
    const types = properties.get(property.name) ?? new Set();
    property.type.split(/\s+\|\s+/).forEach(type => types.add(type));
    properties.set(property.name, types);
  }
  return Object.fromEntries([...properties]
    .filter(([, types]) => [...types].every(type => /^("[^"]*"|undefined|boolean|string|number)$/.test(type)) &&
      !(types.size === 1 && types.has('undefined')))
    .map(([name, types]) => [name, [...types].join(' | ')]));
}

function selectBinding(catalog, name, layer, framework, recipe) {
  const find = key => catalog.entries.find(item =>
    item.id === key || item.name.toLowerCase() === key.toLowerCase());
  const exact = find(name);
  const [parent, ...segments] = name.split('.');
  const entry = exact ?? find(parent);
  if (!entry) fail('UNKNOWN_COMPONENT', 'Unknown component', {component: name});
  const bindings = entry.bindings.filter(item =>
    item.layer === layer && item.framework === (framework === 'core' ? null : framework));
  const primary = layer === 1 ? 'core' : framework + (layer === 2 ? '-adapter' : '-ui');
  if (!exact) {
    const path = segments.join('.').toLowerCase();
    const matches = item => (item.partName ?? item.propertyPath?.join('.'))?.toLowerCase() === path;
    const part = entry.bindings.find(item => item.layer === 3 && (layer === 1 || item.framework === framework) && matches(item));
    const direct = bindings.find(matches);
    if (!part && !direct) fail('UNKNOWN_COMPONENT', 'Unknown component part', {component: name});
    const prefix = part?.framework + '-ui';
    const standalone = part?.id.startsWith(prefix + '-')
      ? bindings.find(item => !item.propertyPath && item.id === primary + part.id.slice(prefix.length))
      : undefined;
    const binding = direct ?? standalone;
    if (binding) {
      const qualified = [entry.name, ...((direct ?? part).propertyPath ?? [(direct ?? part).partName])].join('.');
      return {entry, name: qualified, binding, bindings: []};
    }
  } else {
    const roots = bindings.filter(item => !item.propertyPath && !item.partName);
    const candidates = recipe === undefined ? roots :
      roots.filter(item => item.examples.some(example => example.id === recipe));
    const pool = candidates.length ? candidates : roots;
    const binding = pool.find(item => item.id === primary) ?? pool[0];
    if (binding) return {entry, name: entry.name, binding, bindings};
  }
  fail('UNKNOWN_BINDING', 'No binding for layer and framework', {component: name, layer, framework});
}

function bindingInfo({id, importPath, exportName, propertyPath}) {
  return {id, importPath, exportName, ...(propertyPath ? {propertyPath} : {})};
}

export function getContext(catalog, options = {}, envelopeBytes = 0) {
  let {components, layer = 3, framework, maxBytes = 16384, includeTokens = false,
    format = 'usage', recipe, properties} = options;
  framework ??= layer === 1 ? 'core' : 'react';
  if (!Array.isArray(components) || !components.length || components.length > 10 ||
      components.some((name) => typeof name !== 'string' || !name.trim()) ||
      new Set(components.map((name) => name.toLowerCase())).size !== components.length ||
      ![1, 2, 3].includes(layer) || typeof framework !== 'string' || !framework.trim() ||
      !Number.isInteger(maxBytes) || maxBytes < 256 || maxBytes > 32768 || typeof includeTokens !== 'boolean' ||
      !['usage', 'contract', 'brief'].includes(format) || (recipe!==undefined && (typeof recipe!=='string' || !recipe.trim()))) {
    fail('INVALID_ARGUMENTS', 'Invalid context arguments');
  }

  if (format === 'brief' && (recipe !== undefined || includeTokens || properties !== undefined))
    fail('INVALID_ARGUMENTS', 'Brief context cannot include recipes, property selections or tokens');
  maxBytes -= envelopeBytes;
  if (maxBytes < 256) fail('BUDGET_TOO_SMALL', 'Context reply exceeds maxBytes');
  const selected = components.map(name => selectBinding(catalog, name, layer, framework, recipe));

  const requested = recipe===undefined ? [] : selected.filter(({binding})=>binding.examples.some(example=>example.id===recipe));
  if(recipe!==undefined && requested.length!==1)fail('UNKNOWN_EXAMPLE','Recipe must identify one example in the selected bindings',{recipe});

  const catalogRevision = createHash('sha256').update(JSON.stringify(catalog)).digest('hex');
  if (format === 'brief') {
    const items = selected.map(({name,binding}) => {
      if (!binding.brief) fail('BRIEF_UNAVAILABLE', 'Use usage format for this binding', {component:name});
      return {name, binding:bindingInfo(binding), ...briefApi(binding.brief,binding.contracts)};
    });
    const result = {layer,framework,format,catalogRevision,apiCoverage:'brief',items,truncated:false};
    if (bytes(result) > maxBytes)
      fail('BUDGET_TOO_SMALL', 'Brief exceeds maxBytes', {requiredBytes:bytes(result)});
    return result;
  }
  if (properties !== undefined) {
    if (!properties || Array.isArray(properties) || typeof properties !== 'object' ||
        Object.keys(properties).length !== components.length || recipe !== undefined || includeTokens || format !== 'usage') {
      fail('INVALID_ARGUMENTS', 'Supply one property list per component in usage mode');
    }
    const items = selected.map(({name, binding}, index) => {
      const key = components[index];
      const names = Object.hasOwn(properties, key) && properties[key];
      if (!Array.isArray(names) || !names.length || names.length > 32 ||
          names.some(name => typeof name !== 'string' || !name.trim()) || new Set(names).size !== names.length) {
        fail('INVALID_ARGUMENTS', 'Invalid property selection', {component: key});
      }
      return {name, binding: bindingInfo(binding),
        api: compactApi(binding, new Set(names))};
    });
    const projection = {layer, framework, format, catalogRevision, apiCoverage: 'requested', items, truncated: false};
    if (bytes(projection) > maxBytes) fail('BUDGET_TOO_SMALL', 'Selected properties exceed maxBytes', {requiredBytes: bytes(projection)});
    return projection;
  }
  const result = {layer, framework, format, catalogRevision, apiCoverage: 'library', items: selected.map(({entry, name, binding, bindings}) => ({
    name,
    ...(entry.kind !== 'component' ? {kind: entry.kind} : {}),
    binding: bindingInfo(binding),
    api: compactApi(binding),
    ...(binding.slots ? { events: binding.contracts[0].variants[0].properties.filter(prop => prop.kind === 'event').map(prop => prop.name) } : {}),
    constraints: binding.constraints ?? entry.constraints,
    parts: bindings.filter((item) => item.propertyPath || item.partName).map((item) => ({
      ...(item.partName ? {partName:item.partName,exportName:item.exportName} : {}),
      id: item.id, propertyPath: item.propertyPath, api: compactApi(item),
    })),
    ...(format === 'contract' ? {
      description: binding.constraints ? binding.description : entry.description,
      slots: binding.slots ?? (name === entry.name ? entry.parts.map(part => part.name) : []),
      props: [...new Set(binding.contracts.flatMap(contract => contract.variants.flatMap(variant =>
        variant.properties.filter(property => property.origin === 'library').map(property => property.name))))],
    } : {}),
  })), truncated: false};
  for(const [index,{binding}]of selected.entries()) {
    const example=binding.examples.find(example=>example.id===recipe);
    if(recipe!==undefined && example)result.items[index].example={...example};
  }
  const requiredBytes = bytes(result);
  if (options.maxBytes === undefined && components.length === 1 && recipe === undefined &&
      requiredBytes > maxBytes && requiredBytes <= 32768 - envelopeBytes) {
    const links = selected[0].entry.composesWith;
    if (links?.length) result.items[0].composesWith = links;
    if (bytes(result) > 32768 - envelopeBytes) delete result.items[0].composesWith;
    maxBytes = bytes(result);
  }
  if (requiredBytes > maxBytes) fail('BUDGET_TOO_SMALL',
    recipe!==undefined ? 'Complete API, constraints and selected recipe exceed maxBytes; increase the budget or request code alone with get section examples' : components.length === 1
      ? 'Complete API and constraints exceed maxBytes; increase the budget up to 32768 or use get for the required binding/property'
      : 'Complete API and constraints exceed maxBytes; increase the budget up to 32768 or request fewer components',
    {requiredBytes, maximumBytes:32768, components,...(recipe===undefined?{}:{recipe})});

  const details = selected.map(({entry, binding, bindings}) => ({
    description: entry.kind !== 'component' && format === 'usage' ? entry.description : undefined,
    composesWith: entry.composesWith,
    contracts: entry.kind !== 'component' && format === 'contract' ? binding.contracts : undefined,
    preferredExample: (() => {
      const example = binding.examples.find(item => item.id === 'usage')
        || (bindings.some((item) => item.propertyPath) && binding.examples.find((item) => item.id === 'compound'))
        || binding.examples[0];
      return example && {...example};
    })(),
    recipes: binding.examples.filter(example=>example.summary).map(({id,summary})=>({id,summary})),
    props: format === 'usage' ? primitiveChoices(binding) : undefined,
    variants: format === 'contract' ? binding.contracts.map((contract) => contract.variants.map((variant) =>
        variant.properties.filter((property) => property.origin === 'library').map((property) => ({
          name: property.name, type: property.type, ...(property.optional ? {} : {required: true}),
        })))) : undefined,
    tokens: includeTokens ? entry.tokens.map((token) => token.name) : undefined,
  }));
  for (const [index, {binding}] of selected.entries()) {
    if(result.items[index].example)continue;
    const example = [...binding.examples].sort((a, b) => bytes(a) - bytes(b))[0];
    if (!example) continue;
    result.items[index].example = {...example};
    if (bytes(result) > maxBytes) { delete result.items[index].example; result.truncated = true; }
  }
  for (const [index, detail] of details.entries()) {
    if(recipe!==undefined && result.items[index].example?.id===recipe)continue;
    if (!detail.preferredExample) continue;
    const item = result.items[index], previous = item.example;
    item.example = detail.preferredExample;
    if (bytes(result) > maxBytes) {
      if (previous) item.example = previous; else delete item.example;
      result.truncated = true;
    }
  }
  for (const key of ['description', 'composesWith', 'contracts', 'recipes', 'props', 'variants', 'tokens']) {
    for (const [index, detail] of details.entries()) {
      const item = result.items[index];
      const value = detail[key];
      if(key==='recipes' && !value.length)continue;
      if (value === undefined) continue;
      item[key] = value;
      if (bytes(result) > maxBytes) { delete item[key]; result.truncated = true; }
    }
  }
  return result;
}
