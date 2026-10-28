import { useSelect } from '@dreadnought/react/logic';
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';
import { Button, Input } from '@dreadnought/ui/react';

const options = [
  { value: 'anna', label: 'Анна' },
  { value: 'boris', label: 'Борис', disabled: true },
  { value: 'nina', label: 'Нина' },
];

export function SelectCompositionDemo() {
  const select = useSelect({
    options,
    showSearch: true,
    name: 'assignee',
    slotProps: { root: { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } } },
    'aria-label': 'Исполнитель',
  });
  return (
    <div {...select.rootProps}>
      <Input {...select.controlProps} />
      <Button {...select.clearProps}>Очистить</Button>
      <select {...select.nativeProps}>
        <option value="" />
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
    </div>
  );
}
