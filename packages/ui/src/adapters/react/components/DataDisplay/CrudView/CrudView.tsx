import { useId, useState, Children, cloneElement, isValidElement, type ReactNode } from 'react';
import { CrudViewAdapter, type CrudViewAdapterProps } from '@dreadnought/react/unstyled';
import { Dropdown } from '../../Navigation/Dropdown/Dropdown.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Card } from '../../Surfaces/Card/Card.tsx';
import { Button, type ButtonProps } from '../../Controls/Button/Button.tsx';
import { Input, type InputProps } from '../../Fields/Input/Input.tsx';
import { Form, FormField } from '../../Fields/Form/index.ts';
import { Modal } from '../../Overlays/Modal/Modal.tsx';
import { DataGrid } from '../DataGrid/index.ts';
import styles from '#presentation/DataDisplay/CrudView/CrudView.module.css';

function secondaryActions(actions: ReactNode) {
  return Children.map(actions, (action) =>
    isValidElement<ButtonProps>(action) &&
    action.type === Button &&
    action.props.variant === undefined
      ? cloneElement(action, { variant: 'outlined', size: action.props.size ?? 'compact' })
      : action,
  );
}

function prepareEditor(editor: HTMLDivElement | null) {
  const field = editor?.querySelector<HTMLInputElement>('input:enabled:not([type="hidden"])');
  if (field) field.autofocus = true;
}

function EditorInput(props: InputProps) {
  const id = useId();
  const [message, setMessage] = useState('');
  return (
    <>
      <Input
        {...props}
        invalid={!!message || props.invalid}
        aria-describedby={[props['aria-describedby'], message && id].filter(Boolean).join(' ') || undefined}
        onInvalid={(event) => {
          props.onInvalid?.(event);
          if (event.defaultPrevented) return;
          event.preventDefault();
          const field = event.currentTarget;
          setMessage(field.validationMessage);
          const firstInvalid = Array.from(field.form?.elements ?? []).find(
            (control) => control instanceof HTMLInputElement && control.willValidate && !control.validity.valid,
          );
          if (firstInvalid === field) field.focus();
        }}
        onChange={(event) => {
          if (message) setMessage(event.currentTarget.validationMessage);
          props.onChange?.(event);
        }}
      />
      {message && <span id={id} role="alert">{message}</span>}
    </>
  );
}

function RowButton(props: ButtonProps) {
  return <Button {...props} variant="ghosted" size="compact" />;
}
function DeleteMenu({ label, onDelete }: { label: string; onDelete: () => void }) {
  return (
    <Dropdown items={[{ value: 'delete', label: 'Удалить' }]} onAction={onDelete}>
      {(trigger) => (
        <Button
          {...trigger}
          type="button"
          variant="ghosted"
          size="compact"
          aria-label={'Действия: ' + label}
        >
          <Icon name="ellipsis" />
        </Button>
      )}
    </Dropdown>
  );
}

function CancelButton(props: ButtonProps) {
  return <Button {...props} variant="outlined" />;
}

export type CrudViewProps<T extends object> = CrudViewAdapterProps<T>;
export function CrudView<T extends object>({
  actions,
  controls,
  renderGrid,
  renderDialog,
  ...props
}: CrudViewProps<T>) {
  const compact = !props.columns && props.fields.length <= 3;
  const className = compact ? [styles.root, styles.narrow].join(' ') : styles.root;
  return (
    <Card className={className} size="compact">
      <CrudViewAdapter<T>
        {...props}
        grid={compact && !renderGrid ? { scroll: { x: '100%' }, ...props.grid } : props.grid}
        actions={actions && ((model) => secondaryActions(actions(model)))}
        controls={{
          Button,
          DeleteAction: controls?.Button || controls?.RowButton ? undefined : DeleteMenu,
          RowButton: controls?.Button ?? RowButton,
          CancelButton: controls?.Button ?? CancelButton,
          Input: EditorInput,
          Form,
          Field: FormField,
          ...controls,
        }}
        renderGrid={renderGrid ?? ((grid) => <DataGrid {...grid} />)}
        renderDialog={
          renderDialog ??
          (({ title, content, onClose }) => (
            <Modal
              open
              title={title}
              onOpenChange={(open) => {
                if (!open) onClose();
              }}
              content={
                <div
                  className={styles.editor}
                  ref={props.renderFields || controls?.Input ? undefined : prepareEditor}
                >
                  {content}
                </div>
              }
            >
              {() => null}
            </Modal>
          ))
        }
      />
    </Card>
  );
}
