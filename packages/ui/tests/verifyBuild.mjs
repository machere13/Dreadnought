import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';

const artifact = (name) => readFileSync(fileURLToPath(new URL(`../dist/${name}`, import.meta.url)), 'utf8');
const js = artifact('index.js');
const reactJs = artifact('react.js');
const css = artifact('style.css');
const types = artifact('index.d.ts');
const reactTypes = artifact('adapters/react/index.d.ts');
for (const path of readdirSync(new URL('../dist/presentation/', import.meta.url), { recursive: true })) {
  if (path.endsWith('.d.ts')) {
    assert.doesNotMatch(artifact(`presentation/${path}`), /from ['"](?:react(?:\/[^'"]*)?|[^'"]+\.module\.css)['"]/, path);
  }
}
for (const key of ['vue', 'angular']) {
  const entry = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).exports[`./${key}`];
  for (const path of [entry.types, entry.default]) {
    const source = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /from ['"](?:@dreadnought\/)?react(?:\/|['"])/);
    for (const name of ['DnButton', 'DnPagination', 'DnSwitch']) assert.ok(source.includes(name), name);
  }
}

const styleRules = postcss.parse(css).nodes;
assert.ok(styleRules.length > 0, 'UI CSS must contain component rules');
assert.doesNotMatch(css, /!important/, 'component styles must not depend on !important');
for (const rule of styleRules) {
  assert.equal(rule.type, 'atrule', 'component CSS must not have unlayered top-level rules');
  assert.equal(rule.name, 'layer');
  assert.equal(rule.params, 'dreadnought');
}

assert.doesNotMatch(js, /(?:react|jsx-runtime|style\.css)/i);
assert.match(reactJs, /import ['"]\.\/style\.css['"]/);
assert.match(reactJs, /import ['"]@dreadnought\/themes\/default\.css['"]/);
assert.match(js, /buttonPresentation/);
assert.match(js, /inputPresentation/);
assert.match(js, /textAreaPresentation/);
assert.match(js, /badgePresentation/);
assert.match(js, /codeBlockPresentation/);
assert.match(css, /--dreadnought-button-primary-bg/);
assert.match(css, /--dreadnought-input-border-invalid/);
assert.match(css, /--dreadnought-text-area-text/);
assert.match(css, /--dreadnought-badge-solid-bg/);
assert.match(css, /--dreadnought-code-block-bg/);
assert.match(css, /--dreadnought-input-bg/);
assert.match(css, /--dreadnought-text-area-bg/);
assert.match(css, /min-height:calc\(var\(--dreadnought-text-area-min-rows\)/);
assert.match(css, /max-height:calc\(var\(--dreadnought-text-area-max-rows\)/);
assert.match(css, /resize:none/);
assert.match(css, /border:var\(--dreadnought-button-border-width\) solid/);
assert.match(css, /text-decoration:none/);
assert.match(css, /box-shadow:var\(--dreadnought-button-shadow\)/);
assert.match(css, /width:var\(--dreadnought-button-icon-size\)/);
assert.match(css, /var\(--dreadnought-button-spinner-duration\) linear infinite/);
assert.match(css, /--dreadnought-button-spinner-rotation/);
assert.match(artifact('presentation/Controls/Button/buttonPresentation.d.ts'), /buttonPresentation/);
assert.match(artifact('presentation/Fields/Input/inputPresentation.d.ts'), /inputPresentation/);
assert.match(artifact('presentation/Fields/TextArea/textAreaPresentation.d.ts'), /textAreaPresentation/);
assert.match(artifact('presentation/DataDisplay/Badge/badgePresentation.d.ts'), /badgePresentation/);
assert.match(artifact('presentation/DataDisplay/CodeBlock/codeBlockPresentation.d.ts'), /codeBlockPresentation/);
assert.doesNotMatch(types, /React|ButtonProps|InputProps|TextAreaProps|BadgeProps/);
assert.match(reactTypes, /components\/index\.ts/);

const iconDeclarationPath = fileURLToPath(new URL('../dist/adapters/react/components/DataDisplay/Icon/Icon.d.ts', import.meta.url));
const iconDeclaration = readFileSync(iconDeclarationPath, 'utf8');
assert.match(iconDeclaration, /from ['"]@dreadnought\/ui['"]/, 'IconProps must use the public IconName type');

const presentation = await import('../dist/index.js');
for (const name of ['buttonPresentation', 'inputPresentation', 'textAreaPresentation', 'badgePresentation', 'codeBlockPresentation']) {
  assert.ok(presentation[name]?.root, `${name} must be exported from the built package`);
}
assert.ok(presentation.radarChartPresentation?.root);
assert.ok(presentation.barChartPresentation?.root);
assert.equal(typeof presentation.getBarSeriesClass('__proto__'), 'string');
assert.equal('BarChart' in presentation, false);
assert.ok(presentation.tooltipPresentation?.root);
assert.equal('Tooltip' in presentation, false);
assert.equal(typeof presentation.getRadarSeriesClass('__proto__'), 'string');
assert.equal('RadarChart' in presentation, false);
for (const name of ['Button', 'Input', 'TextArea', 'Badge', 'CodeBlock']) {
  assert.equal(name in presentation, false, `${name} must only be exported by the React entrypoint`);
}
