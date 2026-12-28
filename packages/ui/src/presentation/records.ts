import { checkboxPresentation } from './Fields/Checkbox/checkboxPresentation.ts';
import { radioPresentation } from './Fields/Radio/radioPresentation.ts';
import { iconGeometry, iconPresentation } from './DataDisplay/Icon/index.ts';
const check = iconGeometry('check');
import { tablePresentation } from './DataDisplay/Table/tablePresentation.ts';
import { formPresentation } from './Fields/Form/formPresentation.ts';
import { inputPresentation } from './Fields/Input/inputPresentation.ts';
import { buttonPresentation as btn } from './Controls/Button/buttonPresentation.ts';
import filterBar from './Fields/FilterBar/FilterBar.module.css';
import { selectPresentation as select } from './Fields/Select/selectPresentation.ts';
import { paginationPresentation as pages } from './Navigation/Pagination/paginationPresentation.ts';
import { cardPresentation as card } from './Surfaces/Card/cardPresentation.ts';
import grid from './DataDisplay/DataGrid/DataGrid.module.css';
import crud from './DataDisplay/CrudView/CrudView.module.css';
import view from './Fields/Form/FormView.module.css';
import css from './Records.module.css';
const button = [btn.root, btn.sizes.compact, btn.variants.ghosted].join(' ');
export const recordsPresentation = {
  card: card.root,
  ellipsisPath: iconGeometry('ellipsis').paths.join(' '),
  pageRoot: pages.root,
  pageButton: pages.button,
  pageSummary: pages.summary,
  grid: grid.root,
  crud: crud.root,
  selectClasses: {
    ...select,
    root: [select.root, select.variants.filled, select.sizes.default].filter(Boolean).join(' '),
  },
  filterBar: filterBar.root,
  queryLabel: filterBar.queryLabel,
  outlined: [btn.root, btn.variants.outlined].join(' '),
  chip: [btn.root, btn.sizes.compact, btn.variants.secondary].join(' '),
  searchPath: iconGeometry('search').paths.join(' '),
  closePath: iconGeometry('close').paths.join(' '),
  view: view.view,
  panel: view.panel,
  formActions: view.actions,
  reset: [btn.root, btn.variants.ghosted].join(' '),
  form: formPresentation.root,
  field: formPresentation.field,
  input: [inputPresentation.root, inputPresentation.variants.filled].join(' '),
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
