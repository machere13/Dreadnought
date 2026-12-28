import { createRequire } from 'node:module';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
const postcss = createRequire(resolve('packages/ui/package.json'))('postcss');
const root = 'packages/themes/src/default/tokens';
const tokens = {};
for (const path of readdirSync(root, { recursive: true }).sort()) {
  if (!path.endsWith('.tokens.css')) continue;
  postcss.parse(readFileSync(join(root, path), 'utf8')).walkRules((rule) => {
    if (rule.parent.type !== 'root' || !rule.selectors.includes(':root')) return;
    rule.walkDecls(/^--dreadnought-/, (d) => {
      tokens[d.prop.slice(14)] = d.value.replace(/\s+/g, ' ');
    });
  });
}
const result = 'export default ' + JSON.stringify(tokens, null, 2) + ';\n';
const dest = 'packages/themes/src/contract.mjs';
if (process.argv.includes('--check')) {
  if (readFileSync(dest, 'utf8').replaceAll('\r\n', '\n') !== result)
    throw Error('Refresh theme contract');
} else writeFileSync(dest, result);
console.log(Object.keys(tokens).length, 'tokens');
