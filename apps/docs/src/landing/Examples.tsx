import { Button, Modal } from '@dreadnought/ui/react';
import { playDisclosure } from './sound';

export function Film() {
  return (
    <Modal
      title="Select в проекте"
      onOpenChange={playDisclosure}
      mountPolicy="unmount"
      content={
        <video
          autoPlay
          muted
          controls
          playsInline
          aria-label="Поиск Select, перенос кода и изменение доступности участника"
          src="/demo/select.mp4"
        />
      }
    >
      {(trigger) => (
        <Button {...trigger} className="watch">
          <span aria-hidden="true">▶</span> Демо Select <small>0:46</small>
        </Button>
      )}
    </Modal>
  );
}
