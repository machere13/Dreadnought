import transfer from './Fields/Transfer/Transfer.module.css';
import { buttonPresentation as button } from './Controls/Button/buttonPresentation.ts';
import { checkboxPresentation } from './Fields/Checkbox/checkboxPresentation.ts';
import { pickerInput } from './pickers.ts';
export const transferPresentation = {
  root: transfer.root,
  input: pickerInput,
  checkbox: checkboxPresentation.root,
  action: [button.root, button.variants.primary, button.sizes.compact].join(' '),
  inactive: [button.root, button.variants.outlined, button.sizes.compact].join(' '),
} as const;
