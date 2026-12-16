import { useState } from 'react';
import { Button, Modal, Select, Switch } from '@dreadnought/ui/react';

export function Film() {
  return (
    <Modal
      title="Select в проекте"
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

const options = [
  { value: 'anna', label: 'Анна' },
  { value: 'boris', label: 'Борис' },
  { value: 'vera', label: 'Вера' },
];

export function Lab() {
  const [compact, setCompact] = useState(false);
  const [filled, setFilled] = useState(false);
  const [value, setValue] = useState(['anna', 'vera']);
  return (
    <div className="lab">
      <div className="example">
        <p id="members">Участники проекта</p>
        <Select
          multiple
          showSearch
          allowClear
          aria-labelledby="members"
          controlSize={compact ? 'compact' : 'default'}
          variant={filled ? 'filled' : 'outlined'}
          options={options}
          value={value}
          onValueChange={setValue}
          placeholder="Выберите участников"
        />
      </div>
      <div className="params">
        <Switch checked={compact} onChange={(e) => setCompact(e.currentTarget.checked)}>
          Компактный размер
        </Switch>
        <Switch checked={filled} onChange={(e) => setFilled(e.currentTarget.checked)}>
          Заливка
        </Switch>
      </div>
    </div>
  );
}
