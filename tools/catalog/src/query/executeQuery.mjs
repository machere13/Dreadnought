import { adapterPackages } from '../config.mjs';
import { loadCatalog } from './loadCatalog.mjs';
import { selectEntries } from './selectEntries.mjs';
import { getEntry } from './getEntry.mjs';
import { getContext } from './getContext.mjs';
import { checkProject, requireBindingPackage, requireExamplePackages } from './checkProject.mjs';
import { CatalogQueryError } from './errors.mjs';

export function executeQuery({operation, component, query, catalogPath, projectPath, options = {}}, readCatalog = loadCatalog) {
  if (operation === 'help') return {responseVersion: 1, operation: 'help', commands: {
    list: 'list [--kind component|action|behavior|pattern|domain] [--family NAME] [--layer 1|2|3] [--framework NAME] [--limit 1..50] [--offset N]',
    search: 'search QUERY [list filters]',
    get: 'get COMPONENT [--framework NAME] [--binding ID] [--section overview|api|examples|tokens] [--property NAME] [--example ID] [--include-inherited]',
    context: 'context --components Button,Input [--recipe ID] [--layer 1|2|3] [--framework NAME] [--format usage|contract|brief] [--max-bytes 1024..32768] [--include-tokens]',
    check: 'check --project PATH',
  }, commonFlags: ['--catalog PATH', '--project PATH']};
  const catalog = readCatalog(catalogPath);
  const compatibility = projectPath ? checkProject(catalog, projectPath) : {status: 'unchecked'};
  if (operation === 'check') return {responseVersion: 1, operation, packageVersions: catalog.packageVersions, compatibility, result: compatibility};
  if (compatibility.status === 'incompatible') {
    const code = compatibility.mismatches.length ? 'VERSION_MISMATCH' : 'NO_PACKAGES';
    throw new CatalogQueryError(code, 'Target project is incompatible with this catalog', {compatibility});
  }
  let packageVersions = catalog.packageVersions;
  if (operation === 'context') {
    const relevant = name => !adapterPackages.some(pkg =>
      pkg.name === name && pkg.framework !== options.framework && !compatibility.installed?.[name]);
    packageVersions = Object.fromEntries(Object.entries(packageVersions).filter(([name]) => relevant(name)));
    if (compatibility.missing) compatibility.missing = compatibility.missing.filter(relevant);
  }
  let result;
  if (operation === 'list' || operation === 'search') result = selectEntries(catalog, {...options, query: operation === 'search' ? query : ''});
  else if (operation === 'context') {
    const envelope = {responseVersion: 1, operation, packageVersions, compatibility, result: null};
    const envelopeBytes = Buffer.byteLength(JSON.stringify(envelope), 'utf8') - 4;
    try {
      result = getContext(catalog, options, envelopeBytes);
    } catch (error) {
      if (error instanceof CatalogQueryError && error.code === 'BUDGET_TOO_SMALL' && Number.isInteger(error.details?.requiredBytes)) {
        throw new CatalogQueryError(error.code, error.message, {...error.details, requiredBytes: envelopeBytes + error.details.requiredBytes});
      }
      throw error;
    }
    if (projectPath) for (const item of result.items) requireBindingPackage(compatibility, item.binding);
  }
  else if (operation === 'get') {
    result = getEntry(catalog, component, options);
    if (projectPath && result.binding) requireBindingPackage(compatibility, result.binding);
  } else throw new CatalogQueryError('INVALID_ARGUMENTS', 'Unknown operation', {operation});
  if (projectPath) requireExamplePackages(compatibility,
    result.examples ?? result.items?.flatMap(item => item.example ? [item.example] : []) ?? []);
  return {responseVersion: 1, operation, packageVersions, compatibility, result};
}
