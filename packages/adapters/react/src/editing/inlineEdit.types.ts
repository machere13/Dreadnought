import type { HTMLAttributes, RefCallback, ButtonHTMLAttributes } from 'react';

export interface UseInlineEditOptions<Value> {
  value: Value;
  onValueChange: (value: Value) => void;
  disabled?: boolean;
  isEqual?: (left: Value, right: Value) => boolean;
  validate?: (
    draft: Value,
    context: { signal: AbortSignal },
  ) => string | undefined | Promise<string | undefined>;
}

type ElementRef = { ref: RefCallback<HTMLElement> };
type ButtonProps = Pick<ButtonHTMLAttributes<HTMLElement>, 'type' | 'disabled' | 'onClick'>;

export interface UseInlineEditResult<Value> {
  editing: boolean;
  draft: Value;
  pending: boolean;
  error: string | undefined;
  begin: () => void;
  setDraft: (value: Value) => void;
  confirm: () => Promise<boolean>;
  cancel: () => void;
  rootProps: ElementRef & Pick<HTMLAttributes<HTMLElement>, 'onKeyDown'>;
  previewProps: ButtonProps & ElementRef;
  editorProps: ElementRef &
    Pick<HTMLAttributes<HTMLElement>, 'aria-invalid' | 'aria-busy' | 'aria-describedby'>;
  confirmProps: ButtonProps;
  cancelProps: ButtonProps;
  errorProps: Pick<HTMLAttributes<HTMLElement>, 'id' | 'role'>;
}
