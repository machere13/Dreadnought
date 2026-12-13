import { CrudViewAdapter, type CrudViewAdapterProps } from '@dreadnought/react/unstyled';
import { Button } from '../../Controls/Button/Button.tsx';
import { Input } from '../../Fields/Input/Input.tsx';
import { Form, FormField } from '../../Fields/Form/index.ts';
import { Modal } from '../../Overlays/Modal/Modal.tsx';
import { DataGrid } from '../DataGrid/index.ts';
import styles from '#presentation/DataDisplay/CrudView/CrudView.module.css';

export type CrudViewProps<T extends object> = CrudViewAdapterProps<T>;
export function CrudView<T extends object>({
  controls,
  renderGrid,
  renderDialog,
  ...props
}: CrudViewProps<T>) {
  return (
    <div className={styles.root}>
      <CrudViewAdapter<T>
        {...props}
        controls={{ Button, Input, Form, Field: FormField, ...controls }}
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
              content={<div className={styles.editor}>{content}</div>}
            >
              {() => null}
            </Modal>
          ))
        }
      />
    </div>
  );
}
