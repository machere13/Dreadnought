import { Button, Modal } from '@dreadnought/ui/react';
import { playDisclosure } from './sound';

function DemoVideo() {
  return (
    <video
      autoPlay
      muted
      controls
      playsInline
      aria-label="Поиск Select, перенос кода и изменение доступности участника"
      src="/demo/select.mp4"
    />
  );
}

export function Film() {
  return (
    <Modal
      title="Select в проекте"
      onOpenChange={playDisclosure}
      mountPolicy="unmount"
      content={<DemoVideo />}
    >
      {(trigger) => (
        <Button {...trigger} className="watch" icon={
          <svg aria-hidden="true" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10 8v8l6-4z" fill="currentColor" />
          </svg>
        }>
          Демо <small>0:46</small>
        </Button>
      )}
    </Modal>
  );
}
