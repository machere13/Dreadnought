import {readFileSync} from 'node:fs';

const code = name => readFileSync(new URL(`../recipes/${name}.tsx`,import.meta.url),'utf8');
export const compositionRecipes = {
  Table: [{id:'scrollable-table',summary:'Overflow wrapper: reveal the focused row action on keyboard navigation.',
    code:code('ScrollableTable'),
    guarantees:['Focus handling belongs to the application overflow wrapper; it preserves component props and handlers.','The same wrapper works around a native table. No timer or subscription is required.'],
    responsibilities:['Wire onFocusCapture on every application-owned scrolling table wrapper, even when adapting an existing screen.','At 360px use real Tab and Shift+Tab to reach the last row action. Its full label and focus indicator must be visible, not just focused or partly intersecting the viewport.','If the contract is already in context, implement it without another API query.']}],
  Select: [{id:'controlled-select',summary:'Controlled Select: parent owns value; visible external label.',
    code:code('ControlledSelect'),
    guarantees:['Selection requests a change; the supplied value remains authoritative.','Each instance has its own label id.','The field can shrink inside a narrow grid while retaining its default width when space permits.'],
    responsibilities:['Parent accepts, delays or rejects onValueChange by updating value.','Use the documented multiple branch for arrays; do not wrap Select in a native label.','For constrained field groups use minmax(0, 1fr) grid tracks and minWidth:0 on flex/grid items. Verify the page itself does not scroll horizontally at 360px; a scrolling table is separate.']}],
  Modal: [{id:'dialog-trigger',summary:'Controlled Modal: preserve trigger ref/handlers and return focus on Cancel.',
    code:code('TriggerDialog'),
    guarantees:['Whole trigger props reach Button, including ref and handlers.','unmount discards the input draft when closed.','A physical opener double-click cannot dismiss via the newly exposed backdrop; a fresh backdrop click still dismisses.','Modal owns Tab/Shift+Tab boundary wrapping; do not duplicate its focus or pointer handlers.'],
    responsibilities:['Parent must update open; close is a request in controlled mode.','This recipe retains its trigger. If an action removes it, the application must choose a surviving focus target.','Use an updated Modal adapter for destructive row actions: it consumes the remaining mouse click when its owner disappears. A lock on reopening Archive alone cannot prevent a second click reaching Duplicate underneath.']}],
  Form: [{id:'edit-form',summary:'Validated draft + async save: visible errors, one pending submit, reset.',
    code:code('EditForm'),
    guarantees:['Whitespace-only names are rejected before save.','useForm owns draft, validation and pending submit; concurrent submit is rejected.','Rejected save produces an accessible error.'],
    responsibilities:['initialName initializes one mounted draft. Use a record key when switching records.','save owns external side effects and request cancellation; unmount does not cancel the network request.','Keep fields disabled during save; adapt validation to the business rules.']}],
};

compositionRecipes.Table.push({
  id: 'searchable-directory',
  summary: 'Reusable text directory with search across displayed columns, sorting and reset.',
  code: code('SearchableDirectory'),
  guarantees: ['Filtering preserves source rows. Reset restores their initial order.'],
  responsibilities: ['Supply string-valued records, a unique row key, displayed columns, sort key and localized labels.'],
});
compositionRecipes.Form.push({
  id: 'dependent-choice-form',
  summary: 'Reusable form with two dependent choices, a required text field, validation and a result summary.',
  code: code('DependentChoiceForm'),
  guarantees: ['Changing the first choice clears the dependent selection and previous feedback.'],
  responsibilities: ['Supply group and option names, labels and any domain-specific text validator.'],
});
