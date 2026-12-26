import { buttonPresentation as btn } from './Controls/Button/buttonPresentation.ts';
import { textAreaPresentation as area } from './Fields/TextArea/textAreaPresentation.ts';
import { inputPresentation } from './Fields/Input/inputPresentation.ts';
import { datePickerPresentation as date } from './Fields/DatePicker/datePickerPresentation.ts';
import { timePickerPresentation as time } from './Fields/TimePicker/timePickerPresentation.ts';
import { uploadPresentation } from './Fields/Upload/uploadPresentation.ts';
import { markdownEditorPresentation } from './Fields/MarkdownEditor/markdownEditorPresentation.ts';
import { markdownPreviewPresentation } from './DataDisplay/MarkdownPreview/markdownPreviewPresentation.ts';
const button = [btn.root, btn.sizes.compact, btn.variants.ghosted].join(' ');
const input = [inputPresentation.root, inputPresentation.variants.borderless].join(' ');
export const datePickerFieldPresentation = {
  root: date.root,
  ...date.slots,
  input,
  button,
  day: button + ' ' + date.slots.day,
};
export const timePickerFieldPresentation = {
  root: time.root,
  ...time.slots,
  input,
  button,
  option: button + ' ' + time.slots.option,
};
export const uploadFieldPresentation = {
  ...uploadPresentation,
  button: [btn.root, btn.variants.outlined].join(' '),
};
export const markdownPreviewFieldPresentation = markdownPreviewPresentation;
export const markdownEditorFieldPresentation = {
  ...markdownEditorPresentation,
  field: [area.root, area.variants.borderless, markdownEditorPresentation.field].join(' '),
  button,
  preview: markdownPreviewPresentation.root,
};
