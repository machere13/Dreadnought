import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const frameworks = ['react', 'vue', 'angular'];
const popups = [
  'Drawer',
  'Modal',
  'Dropdown',
  'Popover',
  'Popconfirm',
  'Cascader',
  'CommandPalette',
];
export const touchRoles = {
  Checkbox: 'checkbox',
  Switch: 'switch',
  Tabs: 'tab',
  Accordion: 'button',
  Modal: 'button',
  Drawer: 'button',
  Dropdown: 'button',
  Popover: 'button',
  Popconfirm: 'button',
  CommandPalette: 'button',
  Select: 'combobox',
};

function behavior(name, row) {
  if (name === 'Tree') return [row.collapsed, row.expanded, row.childFocused];
  if (name === 'Select' || name === 'TreeSelect') return [row.openedByArrow, row.closedByEscape];
  const { key, before, after, end } = row;
  if (['Checkbox', 'Switch'].includes(name))
    return [key === 'Space', before.checked !== after?.checked, row.restored];
  if (['Input', 'TextArea'].includes(name)) return [key === 'x', row.edited];
  if (name === 'Tabs')
    return [key === 'ArrowRight', !!after?.selected && after.selected !== before.selected];
  if (name === 'Accordion') return [key === 'Enter', after?.expanded > before.expanded];
  if (popups.includes(name))
    return [
      key === 'Enter',
      after?.expanded > before.expanded || after?.dialogs > before.dialogs,
      end.expanded === before.expanded && end.dialogs === before.dialogs,
      row.returnedFocus,
    ];
  return [];
}

export function compare(names, runs) {
  const errors = [],
    keyboard = [],
    contracts = [];
  if (!names.length || new Set(names).size !== names.length)
    throw Error('Missing or duplicate components');
  for (const fw of frameworks) {
    for (const name of Object.keys(runs[fw]))
      if (!names.includes(name)) errors.push(fw + ' unexpected ' + name);
  }
  for (const name of names) {
    const rows = frameworks.map((fw) => runs[fw][name]);
    if (rows.every((row) => row?.key && row.key === rows[0].key)) keyboard.push(name);
    for (const [index, row] of rows.entries()) {
      const id = frameworks[index] + ' ' + name;
      if (!row?.before || !row.end || !Array.isArray(row.errors)) {
        errors.push(id + ' incomplete');
        continue;
      }
      errors.push(...row.errors.map((error) => id + ' ' + error));
      for (const width of [320, 768, 1440])
        for (const theme of ['dark', 'light']) {
          const cases = row.sizes.filter((size) => size.width === width && size.theme === theme);
          if (cases.length !== 1 || cases[0].overflow !== 0)
            errors.push(id + ' ' + width + ' ' + theme);
        }
      if (touchRoles[name] && row.touch !== true) errors.push(id + ' missing successful tap');
      const checks = behavior(name, row);
      if (index === 0 && checks.length) contracts.push(name);
      if (checks.some((value) => value !== true))
        errors.push(id + ' failed ' + JSON.stringify(checks));
    }
  }
  return { components: names.length, keyboard, contracts, errors };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const load = (file) =>
    JSON.parse(readFileSync(new URL('../dist/' + file + '.json', import.meta.url), 'utf8'));
  const names = load('catalog')
    .entries.filter((entry) => entry.kind === 'component')
    .map((entry) => entry.name);
  const result = compare(
    names,
    Object.fromEntries(frameworks.map((fw) => [fw, load('parity/' + fw)])),
  );
  console.log(
    result.components,
    'components,',
    result.keyboard.length,
    'shared key probes,',
    result.contracts.length,
    'behavior contracts',
  );
  for (const error of result.errors) console.error(error);
  if (result.errors.length) process.exitCode = 1;
}
