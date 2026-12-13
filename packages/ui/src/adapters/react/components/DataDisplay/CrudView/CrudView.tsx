import { CrudViewAdapter, type CrudViewAdapterProps } from '@dreadnought/react/unstyled';
import { Card } from '../../Surfaces/Card/Card.tsx';
import { Button, type ButtonProps } from '../../Controls/Button/Button.tsx';
import { Input } from '../../Fields/Input/Input.tsx';
import { Form, FormField } from '../../Fields/Form/index.ts';
import { Modal } from '../../Overlays/Modal/Modal.tsx';
import { DataGrid } from '../DataGrid/index.ts';
import styles from '#presentation/DataDisplay/CrudView/CrudView.module.css';

function RowButton(props: ButtonProps) {
  return <Button {...props} variant="secondary" size="compact" />;
}
function CancelButton(props: ButtonProps) {
  return <Button {...props} variant="outlined" />;
}

export type CrudViewProps<T extends object> = CrudViewAdapterProps<T>;
export function CrudView<T extends object>({
  controls,
  renderGrid,
  renderDialog,
  ...props
}: CrudViewProps<T>) {
  return (
    <Card className={styles.root} size="compact">
      <CrudViewAdapter<T>
        {...props}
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
              content={<div className={styles.editor}>{content}</div>}
            >
              {() => null}
            </Modal>
          ))
        }
      />
    </Card>
  );
}
