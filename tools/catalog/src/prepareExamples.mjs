import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
const write = (path, data) => writeFileSync(path, data, 'utf8');

function source(entry, fw) {
  const code = entry.bindings.find((b) => b.id === fw + '-ui')?.examples[0]?.code;
  if (!code) throw Error('Missing UI example ' + entry.name + ' ' + fw);
  if (fw !== 'react') return code;
  const fn = code.match(/export function (\w+)/)?.[1];
  const element = code.match(/const (\w+) =\s*</)?.[1];
  if (!fn && !element) throw Error('Missing React entry point for ' + entry.name);
  return code + '\nexport default ' + (fn ?? '()=>' + element);
}

export function prepare(dir, fw, entries, render = source) {
  const ext = { vue: 'vue', angular: 'ts', react: 'tsx' }[fw];
  const lines = [];
  if (fw === 'angular') lines.push("import '@angular/compiler'");
  lines.push("import '@dreadnought/ui/style.css'");
  if (fw !== 'vue') lines.push("import '@dreadnought/themes/default.css'");
  const cases = [];
  for (const entry of entries) {
    const name = entry.name;
    if (!/^[A-Za-z]+$/.test(name)) throw Error(name);
    const file = name + '.' + ext;
    write(join(dir, file), render(entry, fw));
    const id = 'Case' + name;
    const binding = fw === 'angular' ? '{ExampleComponent as ' + id + '}' : id;
    lines.push('import ' + binding + ' from "./' + file + '"');
    cases.push(name + ':' + id);
  }
  lines.push('const C=({' + cases.join(',') + '})[location.search.slice(1)]');
  lines.push(
    {
      react:
        "import {createRoot} from 'react-dom/client'; createRoot(document.querySelector('app-example')).render(<C/>)",
      vue: "import {createApp} from 'vue';createApp(C).mount('app-example')",
      angular:
        "import {bootstrapApplication} from '@angular/platform-browser';import {provideZonelessChangeDetection} from '@angular/core';bootstrapApplication(C,{providers:[provideZonelessChangeDetection()]})",
    }[fw],
  );
  const main = fw === 'react' ? 'main.tsx' : 'main.ts';
  write(join(dir, main), lines.join('\n'));
  write(
    join(dir, 'index.html'),
    '<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><link rel="icon" href="data:,"><body style="margin:0;background:var(--dreadnought-color-surface-canvas);color:var(--dreadnought-color-text-primary);font:16px/1.5 var(--dreadnought-font-family-ui)"><app-example style="display:block;padding:12px"></app-example><script type=module src="./' +
      main +
      '"></script></body></html>',
  );
}
