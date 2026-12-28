import { checkboxPresentation } from './Fields/Checkbox/checkboxPresentation.ts';
import { radioPresentation } from './Fields/Radio/radioPresentation.ts';
import { iconGeometry, iconPresentation } from './DataDisplay/Icon/index.ts';
const check = iconGeometry('check');
import { tablePresentation } from './DataDisplay/Table/tablePresentation.ts';
import { formPresentation } from './Fields/Form/formPresentation.ts';
import { inputPresentation } from './Fields/Input/inputPresentation.ts';
import { buttonPresentation as btn } from './Controls/Button/buttonPresentation.ts';
import css from './Records.module.css';
const button = [btn.root, btn.sizes.compact, btn.variants.ghosted].join(' ');
export const recordsPresentation = {
  form: formPresentation.root,
  field: formPresentation.field,
  input: inputPresentation.root,
  button,
  primary: [btn.root, btn.variants.primary].join(' '),
  danger: button + ' ' + css.danger,
  records: css.records,
  actions: css.actions,
  scroll: css.scroll,
  toolbar: css.toolbar,
  filters: css.filters,
  chips: css.chips,
  pages: css.pages,
  dialog: css.dialog,
  error: css.error,
  table: 'dreadnought-text-table ' + tablePresentation.root,
  checkbox: checkboxPresentation.root,
  radio: radioPresentation.root,
  dot: radioPresentation.dot,
  icon: iconPresentation.root,
  checkPath: check.paths.join(' '),
  checkBox: check.viewBox,
  cell: tablePresentation.cell,
  headerCell: tablePresentation.headerCell,
};
