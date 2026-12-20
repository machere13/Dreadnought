import { Button, FloatingPanel, TextArea } from '@dreadnought/ui/react';

export function FloatingPanelDraftDemo() {
  return (
    <FloatingPanel
      title="Обратная связь"
      rootStyle={{
        bottom: 96,
        maxHeight: 'calc(100dvh - 96px - var(--dreadnought-floating-panel-offset))',
      }}
      content={
        <div style={{ display: 'grid' }}>
          <TextArea
            rows={4}
            aria-label="Сообщение"
            placeholder="Ваше сообщение"
            style={{ maxHeight: 'clamp(3.25rem, 100dvh - 17rem, 12rem)' }}
          />
        </div>
      }
      footer={({ close }) => <Button onClick={close}>Готово</Button>}
    >
      {(trigger) => <Button {...trigger}>Обратная связь</Button>}
    </FloatingPanel>
  );
}
