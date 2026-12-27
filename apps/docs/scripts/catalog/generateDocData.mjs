import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createContext } from '../../../../tools/catalog/src/compiler.mjs';
import { packages } from '../../../../tools/catalog/src/config.mjs';
import { tableApiGroups } from './tableApi.mjs';

function apiOwner(entry, binding) {
  if (binding.propertyPath?.length) return [entry.name, ...binding.propertyPath].join('.');
  const name = binding.exportName?.replace(/Adapter$/, '');
  return binding.layer > 1 && binding.id !== 'react-logic' && name && name !== entry.name ? name : entry.name;
}

function apiRows(entry, binding) {
  const owner = apiOwner(entry, binding);
  const peers = entry.bindings.filter((item) =>
    item.framework === binding.framework && apiOwner(entry, item) === owner);
  const descriptions = Object.assign({}, ...peers.map((item) => item.propertyDescriptions), binding.propertyDescriptions);
  const defaults = Object.assign({}, ...peers.filter((item) => item.layer > 1).map((item) => item.defaults), binding.defaults);
  const props = new Map();
  for (const contract of binding.contracts) for (const variant of contract.variants) {
    for (const prop of variant.properties) {
      if (prop.type === 'undefined' || prop.type === 'never') continue;
      if (prop.origin !== 'library' && !descriptions[prop.name] && !Object.hasOwn(defaults, prop.name)) continue;
      const previous = props.get(prop.name) ?? [];
      previous.push(prop);
      props.set(prop.name, previous);
    }
  }
  const prefix = owner !== entry.name ? `${owner}.` : '';
  return [...props].map(([name, variants]) => {
    const types = [...new Set(variants.map((prop) => prop.values?.join(' | ') ?? prop.type.replace(/ \| undefined/g, '')))].filter((type) => type !== 'undefined');
    const fallback = Object.hasOwn(defaults, name) ? String(typeof defaults[name] === 'object' ? JSON.stringify(defaults[name]) : defaults[name]) : '—';
    return [prefix + name, types.join(' | ') || 'undefined', fallback, descriptions[name] ?? 'Свойство компонента'];
  });
}

export function coreReferenceEntries(catalog) {
  const entries = catalog.entries.flatMap((entry) => entry.bindings
    .filter((binding) => binding.layer === 1 && binding.importPath === '@dreadnought/core')
    .map((binding) => ({
      kind: entry.kind,
      name: binding.exportName,
      family: entry.family,
      description: binding.description ?? entry.description,
      constraints: entry.constraints ?? [],
      examples: binding.examples ?? [],
      contracts: binding.contracts ?? [],
    })));
  const functions = new Map();
  for (const entry of entries) {
    if (!functions.has(entry.name) || functions.get(entry.name).kind === 'component') {
      functions.set(entry.name, entry);
    }
  }
  return [...functions.values()].sort((left, right) => left.name.localeCompare(right.name));
}

function frameworkDocs(entry) {
  const frameworks = {};
  for (const binding of entry.bindings.filter(item => item.layer === 3 && !item.partName && ['vue', 'angular'].includes(item.framework))) {
    const unstyled = entry.bindings.find(item => item.framework === binding.framework && item.layer === 2);
    const rows = binding.contracts[0].variants[0].properties.map(prop => [
      prop.name, prop.type, String(binding.defaults[prop.name] ?? '—'),
      binding.propertyDescriptions[prop.name] ?? 'Свойство компонента',
    ]);
    const parts = entry.bindings.filter(item => item.framework === binding.framework && item.layer === 3 && item.partName).map(part => {
      const adapter = entry.bindings.find(item => item.framework === binding.framework && item.layer === 2 && item.partName === part.partName);
      if (!adapter) throw new Error('Missing adapter for ' + part.exportName);
      for (const prop of part.contracts[0].variants[0].properties) {
        rows.push([part.exportName + '.' + prop.name, prop.type, String(part.defaults[prop.name] ?? '—'), part.propertyDescriptions[prop.name] ?? prop.name]);
      }
      return { name: part.exportName, readyCode: part.examples[0].code, adapterCode: adapter.examples[0].code };
    });
    frameworks[binding.framework] = {
      parts,
      readyCode: binding.examples[0].code, adapterCode: unstyled.examples[0].code, apiRows: rows,
    };
  }
  return frameworks;
}

export function prepareCatalogDocs(root, context) {
  const catalog = JSON.parse(readFileSync(path.join(root, 'tools/catalog/dist/catalog.json'), 'utf8'));
  const components = {};
  const sharedPages = [];
  for (const entry of catalog.entries) {
    if (entry.kind !== 'component') continue;
    const ready = entry.bindings.find((binding) => binding.id === 'react-ui');
    const adapter = entry.bindings.find((binding) => binding.id === 'react-adapter');
    const owner = entry.docsUrl?.match(/^\/components\/([^/]+)\//)?.[1];
    if (!adapter && ready?.examples.length && owner && owner !== entry.name.toLowerCase()) {
      sharedPages.push({ owner, entry, ready });
      continue;
    }
    const relatedCore = (entry.composesWith ?? []).map(id => catalog.entries.find(item => item.id === id))
      .find(item => item?.kind === 'domain')?.bindings.find(binding => binding.id === 'core');
    const logic = entry.bindings.find((binding) => binding.id === 'react-logic') ?? entry.bindings.find((binding) => binding.layer === 1) ?? relatedCore;
    if (!adapter?.examples.length || (ready && !ready.examples.length)) throw new Error(`Missing documentation example: ${entry.name}`);
    const frameworks = frameworkDocs(entry);
    components[entry.name.toLowerCase()] = {
      ...(Object.keys(frameworks).length ? { frameworks } : {}),
      ...(ready ? { readyCode: ready.examples[0].code } : {}),
      adapterCode: adapter.examples[0].code,
      ...(logic?.examples[0] ? { logicCode: logic.examples[0].code } : {}),
      apiRows: entry.bindings.filter((binding) => binding.framework === 'react' && binding.layer === (ready ? 3 : 2)).flatMap((binding) => apiRows(entry, binding)),
      ...(entry.name === 'Table' ? { apiGroups: tableApiGroups(context ?? createContext(root, packages)) } : {}),
    };
  }
  for (const { owner, entry, ready } of sharedPages) {
    const page = components[owner];
    if (!page) throw new Error(`Missing documentation page for ${entry.name}: ${owner}`);

    for (const [framework, helper] of Object.entries(frameworkDocs(entry))) {
      const target = page.frameworks?.[framework];
      if (!target) throw new Error('Missing ' + framework + ' documentation for ' + owner);
      target.parts.push({ name: entry.name, readyCode: helper.readyCode, adapterCode: helper.adapterCode }, ...helper.parts);
      for (const [name, ...values] of helper.apiRows) {
        target.apiRows.push([entry.name + '.' + name, ...values]);
      }
    }
    for (const [name, ...values] of apiRows(entry, ready)) {
      page.apiRows.push([`${entry.name}.${name}`, ...values]);
    }
  }
  const output = path.join(root, 'apps/docs/src/data/catalog/generated/catalog-docs.json');
  mkdirSync(path.dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify({
    packageVersions: catalog.packageVersions, components, core: coreReferenceEntries(catalog),
  }, null, 2)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  prepareCatalogDocs(fileURLToPath(new URL('../../../../', import.meta.url)));
}
