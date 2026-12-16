import { useState } from 'react';
import { Button, Modal, Select, Switch } from '@dreadnought/ui/react';
import { play, playDisclosure } from './sound';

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

const options = [
  { value: 'anna', label: 'Анна' },
  { value: 'boris', label: 'Борис' },
  { value: 'vera', label: 'Вера' },
];

export function SelectDemo() {
  const [compact, setCompact] = useState(false);
  const [filled, setFilled] = useState(false);
  const [value, setValue] = useState(['anna', 'vera']);
  return (
    <div className="selection">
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
          onOpenChange={playDisclosure}
          onValueChange={(next) => {
            play(next.length > value.length ? 'select' : next.length ? 'remove' : 'clear');
            setValue(next);
          }}
          placeholder="Выберите участников"
        />
      </div>
      <div className="params">
        <Switch checked={compact} onChange={(e) => {
          play(e.currentTarget.checked ? 'on' : 'off');
          setCompact(e.currentTarget.checked);
        }}>
          Компактный размер
        </Switch>
        <Switch checked={filled} onChange={(e) => {
          play(e.currentTarget.checked ? 'on' : 'off');
          setFilled(e.currentTarget.checked);
        }}>
          Заливка
        </Switch>
      </div>
    </div>
  );
}
