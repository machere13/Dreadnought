import { useState } from 'react';
import { Button, Modal } from '@dreadnought/ui/react';
import { ParticipantForm } from './ParticipantForm.tsx';
import type { Participant, ParticipantDraft } from './fixtures.ts';
import styles from './scenarios.module.css';

export function ParticipantEditor({
  participant,
  onSave,
  disabled = false,
}: {
  participant?: Participant;
  onSave: (value: ParticipantDraft) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Modal
      disabled={disabled}
      open={open}
      onOpenChange={setOpen}
      title={participant ? 'Изменить участника' : 'Новый участник'}
      content={
        open && (
          <ParticipantForm
            value={participant}
            onCancel={() => setOpen(false)}
            onSave={(value) => {
              onSave(value);
              setOpen(false);
            }}
          />
        )
      }
    >
      {(trigger) => (
        <Button
          {...trigger}
          variant={participant ? 'ghosted' : 'primary'}
          aria-label={participant ? `Изменить ${participant.name}` : undefined}
        >
          {participant ? 'Изменить' : 'Добавить участника'}
        </Button>
      )}
    </Modal>
  );
}

export function ParticipantActions({
  participant,
  onSave,
  onDelete,
}: {
  participant: Participant;
  onSave: (value: ParticipantDraft) => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.actions}>
      <ParticipantEditor participant={participant} onSave={onSave} />
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Удалить участника?"
        content={<p>Запись «{participant.name}» будет удалена из списка.</p>}
        footer={
          <div className={styles.actions}>
            <Button
              onClick={() => {
                setOpen(false);
                onDelete();
              }}
            >
              Подтвердить удаление
            </Button>
            <Button variant="outlined" onClick={() => setOpen(false)}>
              Отмена
            </Button>
          </div>
        }
      >
        {(trigger) => (
          <Button {...trigger} variant="ghosted" aria-label={`Удалить ${participant.name}`}>
            Удалить
          </Button>
        )}
      </Modal>
    </div>
  );
}
