import { iconPresentation, iconGeometry } from './DataDisplay/Icon/index.ts';
const calendar = iconGeometry('calendar'),
  clock = iconGeometry('clock'),
  close = iconGeometry('close');
const pickerIcons = {
  icon: iconPresentation.root,
  closeBox: close.viewBox,
  closePath: close.paths.join(' '),
};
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
  ...pickerIcons,
  openBox: calendar.viewBox,
  openPath: calendar.paths.join(' '),
  ...date.slots,
  input,
  button,
  day: button + ' ' + date.slots.day,
};
export const timePickerFieldPresentation = {
  root: time.root,
  ...pickerIcons,
  openBox: clock.viewBox,
  openPath: clock.paths.join(' '),
  ...time.slots,
  confirm: [btn.root, btn.sizes.compact, btn.variants.primary].join(' '),
  input,
  button,
  option: button + ' ' + time.slots.option,
};
const retry = iconGeometry('redo');
export const uploadFieldPresentation = {
  ...pickerIcons,
  retryBox: retry.viewBox,
  retryPath: retry.paths.join(' '),
  action: button,
  ...uploadPresentation,
  button: [btn.root, btn.sizes.compact, btn.variants.primary].join(' '),
};
export const markdownPreviewFieldPresentation = markdownPreviewPresentation;
import { toolbarPresentation } from './Controls/Toolbar/toolbarPresentation.ts';
const commands = {
  bold: 'bold',
  italic: 'italic',
  strikethrough: 'strikethrough',
  heading: 'heading',
  quote: 'quote',
  unorderedList: 'unordered-list',
  orderedList: 'ordered-list',
  inlineCode: 'code',
  codeBlock: 'code-block',
  link: 'link',
  image: 'image',
  table: 'table',
  undo: 'undo',
  redo: 'redo',
  edit: 'code',
  live: 'columns',
  preview: 'eye',
} as const;
const editorIcons = Object.fromEntries(
  Object.entries(commands).flatMap(([key, name]) => {
    const data = iconGeometry(name);
    return [
      [key + 'Box', data.viewBox],
      [key + 'Path', data.paths.join(' ')],
    ];
  }),
);
export const markdownEditorFieldPresentation = {
  ...editorIcons,
  icon: iconPresentation.root,
  ...markdownEditorPresentation,
  toolbar: [
    toolbarPresentation.root,
    toolbarPresentation.orientations.horizontal,
    markdownEditorPresentation.toolbar,
  ].join(' '),
  field: [area.root, markdownEditorPresentation.field].join(' '),
  button,
  preview: markdownPreviewPresentation.root,
};
