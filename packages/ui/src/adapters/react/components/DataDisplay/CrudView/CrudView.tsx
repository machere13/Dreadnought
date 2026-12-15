import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import { CrudViewAdapter, type CrudViewAdapterProps } from '@dreadnought/react/unstyled';
import { Card } from '../../Surfaces/Card/Card.tsx';
import { Button, type ButtonProps } from '../../Controls/Button/Button.tsx';
import { Input } from '../../Fields/Input/Input.tsx';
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

function RowButton(props: ButtonProps) {
  return <Button {...props} variant="ghosted" size="compact" />;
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
        actions={actions && ((model) => secondaryActions(actions(model)))}
        controls={{
          Button,
          RowButton: controls?.Button ?? RowButton,
          CancelButton: controls?.Button ?? CancelButton,
          Input,
          Form,
          Field: FormField,
          ...controls,
        }}
        renderGrid={renderGrid ?? ((grid) => <DataGrid {...grid} size="small" />)}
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
