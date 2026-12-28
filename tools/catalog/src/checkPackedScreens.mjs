import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pnpmCommand } from './syncConsumer.mjs';

const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
if (!process.env.npm_execpath?.includes('pnpm')) throw Error('Use pnpm run catalog:packed');
const work = mkdtempSync(join(tmpdir(), 'dn-packed-'));
const archives = process.argv[2] ? resolve(process.argv[2]) : work;
function pnpm(cwd, ...args) {
  const [bin, ...params] = pnpmCommand(process.env.npm_execpath, args);
  execFileSync(bin, params, { cwd, stdio: 'inherit' });
}
try {
  if (!process.argv[2]) {
    for (const dir of [
      'core',
      'themes',
      'adapters/dom',
      'adapters/vue',
      'ui',
      'adapters/angular/dist',
    ])
      pnpm(resolve('packages', dir), 'pack', '--pack-destination', archives.replaceAll('\\', '/'));
  }
  for (const fw of ['vue', 'angular']) {
    const src = resolve('examples', fw);
    const root = join(work, fw);
    const dest = join(root, 'examples', fw);
    mkdirSync(dest, { recursive: true });
    for (const file of readdirSync(src))
      if (/\.(ts|vue|html|json)$/.test(file)) cpSync(join(src, file), join(dest, file));
    cpSync('tsconfig.base.json', join(root, 'tsconfig.base.json'));
    cpSync('examples/queue', join(root, 'examples/queue'), { recursive: true });
    const pkg = read(join(src, 'package.json'));
    const overrides = {};
    for (const name of ['core', 'themes', 'dom', 'ui', fw]) {
      const version = read(
        'packages/' +
          (['core', 'themes', 'ui'].includes(name) ? name : 'adapters/' + name) +
          '/package.json',
      ).version;
      const file = join(archives, 'dreadnought-' + name + '-' + version + '.tgz');
      if (!existsSync(file)) throw Error('Missing ' + file);
      overrides['@dreadnought/' + name] = 'file:' + file.replaceAll('\\', '/');
    }
    const edges = {};
    for (const parent of ['ui', 'dom', fw]) {
      const folder = parent === 'ui' ? 'ui' : 'adapters/' + parent;
      const deps = read('packages/' + folder + '/package.json').dependencies;
      for (const dependency of Object.keys(deps ?? {})) {
        if (overrides[dependency])
          edges['@dreadnought/' + parent + '>' + dependency] = overrides[dependency];
      }
    }
    pkg.pnpm = { overrides: edges };
    Object.assign(pkg.dependencies, overrides);
    for (const deps of [pkg.dependencies, pkg.devDependencies]) {
      for (const name of Object.keys(deps)) {
        if (name.startsWith('@dreadnought/')) continue;
        const local = join(src, 'node_modules', name, 'package.json');
        deps[name] = read(
          existsSync(local) ? local : resolve('node_modules', name, 'package.json'),
        ).version;
      }
    }
    for (const name of ['typescript', 'vite'])
      pkg.devDependencies[name] = read('node_modules/' + name + '/package.json').version;
    writeFileSync(join(dest, 'package.json'), JSON.stringify(pkg, null, 2));
    pnpm(
      dest,
      'install',
      '--ignore-scripts',
      '--prefer-offline',
      '--config.auto-install-peers=false',
      '--strict-peer-dependencies',
    );
    const forbidden = fw === 'vue' ? ['react', '@angular+core'] : ['react', 'vue'];
    for (const file of readdirSync(join(dest, 'node_modules/.pnpm')))
      if (forbidden.some((p) => file.startsWith(p + '@')))
        throw Error('Unexpected runtime ' + file);
    pnpm(dest, 'run', 'build');
    execFileSync(process.execPath, [resolve('tools/catalog/src/checkScreens.mjs'), fw], {
      cwd: root,
      stdio: 'inherit',
    });
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
