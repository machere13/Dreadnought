import { useSelect } from '@dreadnought/react/logic';
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';
import { Button, Input } from '@dreadnought/ui/react';

const options = [
  { value: 'anna', label: 'Анна' },
  { value: 'boris', label: 'Борис', disabled: true },
  { value: 'nina', label: 'Нина' },
];

function SelectCollection({ multiple }: { multiple: boolean }) {
  const select = useSelect({
    options,
    multiple,
    showSearch: multiple,
    name: 'assignee',
    'aria-label': multiple ? 'Участники команды' : 'Исполнитель',
    slotProps: {
      root: { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
      popup: { style: { position: 'fixed', inset: 'auto', margin: 0 } },
    },
  });
  return (
    <div {...select.rootProps}>
      <Input {...select.controlProps} />
      <Button {...select.clearProps}>Очистить</Button>
      <select {...select.nativeProps}>
        {!multiple && <option value="" />}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <div {...select.popupProps}>
        <SelectOptionsAdapter
          select={select}
          optionRender={(option) => <strong>{option.label}</strong>}
        />
      </div>
      <p role="status" style={{ width: '100%' }}>
        Выбрано: {select.state.selectedOptions.map((option) => option.label).join(', ') || 'никого'}
      </p>
    </div>
  );
}

export function SelectCompositionDemo() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <section>
        <h4>Один исполнитель</h4>
        <SelectCollection multiple={false} />
      </section>
      <section>
        <h4>Команда с поиском</h4>
        <SelectCollection multiple />
      </section>
    </div>
  );
}
