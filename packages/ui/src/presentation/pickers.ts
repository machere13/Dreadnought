import selection from './Selection.module.css';
import { selectPresentation } from './Fields/Select/selectPresentation.ts';
import { treePresentation } from './Navigation/Tree/treePresentation.ts';
import { popoverPresentation } from './Overlays/Popover/popoverPresentation.ts';
import { treeSelectPresentation } from './Fields/TreeSelect/treeSelectPresentation.ts';
import { inputPresentation } from './Fields/Input/inputPresentation.ts';
import cascade from './Fields/Cascader/Cascader.module.css';
import styles from './Pickers.module.css';
import { buttonPresentation as btn } from './Controls/Button/buttonPresentation.ts';
import { iconGeometry, iconPresentation } from './DataDisplay/Icon/index.ts';
const down = iconGeometry('down'),
  close = iconGeometry('close');
export const pickerInput = [inputPresentation.root, inputPresentation.sizes.compact].join(' ');
export const cascadeFieldPresentation = {
  root: [selectPresentation.root, selectPresentation.variants.filled, cascade.root].join(' '),
  mark: selection.mark,
  popup: [popoverPresentation.root, cascade.popup, styles.panel].join(' '),
};
export const treeFieldPresentation = {
  ...treePresentation,
  treeRoot: treeSelectPresentation.root,
  field: treeSelectPresentation.slots.field,
  selection: treeSelectPresentation.slots.selection,
  tag: treeSelectPresentation.slots.tag,
  tagLabel: treeSelectPresentation.slots.tagLabel,
  actions: treeSelectPresentation.slots.actions,
  text: [inputPresentation.root, inputPresentation.variants.borderless].join(' '),
  action: [btn.root, btn.sizes.compact, btn.variants.ghosted].join(' '),
  icon: iconPresentation.root,
  downPath: down.paths.join(' '),
  downBox: down.viewBox,
  closePath: close.paths.join(' '),
  closeBox: close.viewBox,
  popup: [treeSelectPresentation.slots.popup, styles.panel, styles.search].join(' '),
  viewport: treeSelectPresentation.slots.viewport,
  input: pickerInput,
  empty: treeSelectPresentation.slots.empty,
};
