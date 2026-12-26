import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCatalog } from './query/loadCatalog.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const catalog = loadCatalog(join(root, 'tools/catalog/dist/catalog.json'));
for (const framework of ['vue', 'angular']) {
  const cwd = join(root, 'examples', framework);
  const vue = framework === 'vue';
  const compiler = vue ? 'vue-tsc' : '@angular/compiler-cli';
  const moduleDir = join(cwd, 'node_modules', compiler);
  const { bin } = JSON.parse(readFileSync(join(moduleDir, 'package.json'), 'utf8'));
  const directory = mkdtempSync(join(cwd, '.catalog-'));
  try {
    const files = [];
    for (const entry of catalog.entries) {
      for (const binding of entry.bindings.filter((item) => item.framework === framework)) {
        for (const example of binding.examples) {
          const file = 'Sample' + files.length + (vue ? '.vue' : '.ts');
          files.push(file);
          writeFileSync(join(directory, file), example.code);
        }
      }
    }
    if (files.length < 152) throw Error('Missing examples for ' + framework);
    const config = join(directory, 'tsconfig.json');
    writeFileSync(config, JSON.stringify({ extends: '../tsconfig.json', include: [], files }));
    execFileSync(
      process.execPath,
      [join(moduleDir, bin[vue ? 'vue-tsc' : 'ngc']), '-p', config, '--noEmit'],
      { cwd, stdio: 'inherit' },
    );
    console.log(framework, files.length);
  } finally {
    if (directory.startsWith(join(cwd, '.catalog-'))) rmSync(directory, { recursive: true });
  }
}
