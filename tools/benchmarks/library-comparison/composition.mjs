export const patch = process.env.P13_PROFILE === 'patch';
export const batch = patch || process.env.P13_PROFILE === 'batch';
export const direct = process.env.P13_PROFILE === 'brief-screen';
export const filtered = process.env.P13_PROFILE === 'brief-filtered';
export const dependent = process.env.P13_PROFILE === 'brief-dependent';
export const brief = filtered || dependent || direct || process.env.P13_PROFILE === 'brief';
export const composition = brief || batch || process.env.P13_PROFILE === 'composition';

const api = {
  mui: '@mui/material: Table, TableHead, TableBody, TableRow, TableCell, TableSortLabel(active,direction,onClick), TableContainer, Checkbox, TextField(name,required,type,value,onChange,slotProps), Dialog(open,onClose), DialogTitle, DialogContent, DialogActions, Button(type,onClick,disabled), Alert, Paper, Stack. All public exports available. No icons package.',
  dreadnought:
    '@dreadnought/ui/react: CrudView props title,fields:[{key,label,type?,required?,defaultSortOrder?:"ascend"|"descend"}],rowKey:row=>id,load:async(signal)=>rows,onSave:async(draft,oldRowOrUndefined,signal)=>completeRow, onDelete?:async(row,signal)=>void,actions:({reload})=>node,grid:{rowSelection:{},pagination:false}. Built in local CRUD, search across fields, sort, dialogs, loading/retry, empty, thrown Error messages. Button(type,onClick,disabled). All public exports available.',
};

export function compositionPrompt(job) {
  return `Produce ONLY raw App.jsx with export default function App(), no fences, tools or explanation. React 19 JSX automatic runtime, local data only. Only React, native HTML/CSS and assigned kit. Use its ready components including dialog or integrated CRUD view. Use concise code. Responsive polished admin workspace in Russian, kit theme, visible focus, internal table scroll on narrow screens. 1920x1080 and 390x844. Keyboard accessible. Restore focus, no page overflow or console errors. No custom test hooks.
${job.task}
Data: ${JSON.stringify(job.fixture)}
Keep changes locally, retry may reset fixture. Use 150 ms for loading and saving; name offline rejects save without losing draft. Reject whitespace names. No pagination. Search immediately. Sort by name initially ascending, first click descending. Semantic table, row checkboxes, search input type=search, sort button in Имя header. Exact Russian actions Добавить, Изменить, Удалить (row labels may append name), Отмена, Сохранить, Удалить (confirm), Имитировать ошибку (load error), Повторить (retry). Dialog inputs name attributes name,email,city. Mark errors role=alert. Visible Загрузка… and Нет записей for loading and empty. Escape cancels. API: ${api[job.lib]}`;
}

export const participantRows = (page) => page.locator('tbody tr').filter({ hasText: '@' });
export function control(page, id) {
  if (!composition) return page.getByTestId(id);
  const dialog = page.getByRole('dialog');
  const row = participantRows(page).filter({ hasText: 'anna@example.com' });
  const button = (scope, name) =>
    scope.getByRole('button', { name, exact: typeof name === 'string' });
  switch (id) {
    case 'search':
      return page.locator('input[type=search]');
    case 'row-1':
      return row;
    case 'row-2':
      return participantRows(page).filter({ hasText: 'mark@example.com' });
    case 'sort':
      return page.locator('thead th').filter({ hasText: 'Имя' }).getByRole('button');
    case 'select-1':
      return row.locator('input[type=checkbox]');
    case 'edit-1':
      return button(row, /^Изменить/);
    case 'delete-1':
      return button(row, /^Удалить/);
    case 'email':
    case 'name':
    case 'city':
      return dialog.locator('input[name=' + id + ']');
    case 'save':
      return button(dialog, 'Сохранить');
    case 'cancel':
      return button(dialog, 'Отмена');
    case 'confirm':
      return button(dialog, 'Удалить');
    case 'add':
      return button(page, 'Добавить');
    case 'simulate':
      return button(page, 'Имитировать ошибку');
    case 'retry':
      return button(page, 'Повторить');
    case 'error':
      return page.getByRole('alert').first();
    case 'empty':
      return page.locator('xpath=//*[text()[normalize-space(.)="Нет записей"]]').first();
    case 'loading':
      return page.getByText(/^Загрузка/).first();
    default:
      throw Error('Unknown control: ' + id);
  }
}
