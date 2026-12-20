import { useId, useState } from 'react';
import { Button, Input, Drawer, Form, FormField, Icon } from '@dreadnought/ui/react';

export function DrawerProfileDemo() {
  const formId = useId();
  const [open, setOpen] = useState(false);
  const [savedName, setSavedName] = useState('');
  const [draft, setDraft] = useState('');
  return (
    <div>
      <Drawer
        open={open}
        mountPolicy="unmount"
        aria-label="Настройки профиля"
        onOpenChange={(next) => {
          if (next) setDraft(savedName);
          setOpen(next);
        }}
        content={({ close }) => (
          <>
            <div data-slot="drawer-header">
              <h2>Профиль</h2>
              <Button
                type="button"
                aria-label="Закрыть"
                variant="ghosted"
                size="compact"
                icon={<Icon name="close" />}
                onClick={close}
              />
            </div>
            <Form
              data-slot="drawer-body"
              id={formId}
              onSubmit={(event) => {
                event.preventDefault();
                if (!draft.trim()) return;
                setSavedName(draft.trim());
                close();
              }}
              style={{ display: 'grid', alignContent: 'start', gap: 16 }}
            >
              <FormField label="Имя профиля" required>
                {(props) => (
                  <Input
                    {...props}
                    required
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Ваше имя"
                  />
                )}
              </FormField>
            </Form>
            <div data-slot="drawer-footer">
              <Button variant="secondary" onClick={close}>
                Отмена
              </Button>
              <Button type="submit" form={formId} disabled={!draft.trim()}>
                Сохранить профиль
              </Button>
            </div>
          </>
        )}
      >
        {(trigger) => <Button {...trigger}>Настроить профиль</Button>}
      </Drawer>
      <p role="status">Сохранённое имя: {savedName || 'не задано'}</p>
    </div>
  );
}
