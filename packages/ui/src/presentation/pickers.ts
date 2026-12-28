import selection from './Selection.module.css';
import { selectPresentation } from './Fields/Select/selectPresentation.ts';
import { treePresentation } from './Navigation/Tree/treePresentation.ts';
import { popoverPresentation } from './Overlays/Popover/popoverPresentation.ts';
import { treeSelectPresentation } from './Fields/TreeSelect/treeSelectPresentation.ts';
import { inputPresentation } from './Fields/Input/inputPresentation.ts';
import cascade from './Fields/Cascader/Cascader.module.css';
import styles from './Pickers.module.css';
const trigger = [
  selectPresentation.root,
  selectPresentation.variants.filled,
  cascade.root,
  styles.trigger,
].join(' ');
export const pickerInput = [inputPresentation.root, inputPresentation.sizes.compact].join(' ');
export const cascadeFieldPresentation = {
  root: [selectPresentation.root, selectPresentation.variants.filled, cascade.root].join(' '),
  mark: selection.mark,
  popup: [popoverPresentation.root, cascade.popup, styles.panel].join(' '),
};
export const treeFieldPresentation = {
  ...treePresentation,
  field: trigger,
  popup: [treeSelectPresentation.slots.popup, styles.panel, styles.search].join(' '),
  viewport: treeSelectPresentation.slots.viewport,
  input: pickerInput,
  empty: treeSelectPresentation.slots.empty,
};
