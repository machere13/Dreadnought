import { Button, Input, Modal } from '@dreadnought/ui/react';

export function TriggerDialog({ open, onOpenChange }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return <Modal title="Профиль" open={open} onOpenChange={onOpenChange}
    mountPolicy="unmount" content={<Input aria-label="Имя" />}
    footer={({ close }) => <Button type="button" onClick={close}>Отмена</Button>}>
    {trigger => <Button {...trigger}>Редактировать</Button>}
  </Modal>;
}
