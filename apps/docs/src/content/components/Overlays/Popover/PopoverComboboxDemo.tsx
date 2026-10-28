import { createPortal } from 'react-dom';
import { useSelect } from '@dreadnought/react/logic';
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';
import { Button, Input, Popover } from '@dreadnought/ui/react';

const options = [
  { value: 'anna', label: 'Анна' },
  { value: 'boris', label: 'Борис', disabled: true },
  { value: 'nina', label: 'Нина' },
];

export function PortaledCombobox() {
  const select = useSelect({
    options,
    showSearch: true,
    name: 'assignee',
    'aria-label': 'Участник в панели',
    slotProps: {
      popup: {
        style: {
          position: 'fixed',
          inset: 'auto',
          margin: 0,
          padding: 8,
          maxWidth: 'calc(100vw - 16px)',
          border: '1px solid var(--dreadnought-select-border)',
          borderRadius: 'var(--dreadnought-select-radius)',
          background: 'var(--dreadnought-select-popup-bg)',
          color: 'var(--dreadnought-select-text)',
          backdropFilter: 'var(--dreadnought-popup-backdrop-filter)',
        },
      },
    },
  });
  return (
    <div {...select.rootProps}>
      <Input {...select.controlProps} placeholder="Найдите участника" />
      <select {...select.nativeProps}>
        <option value="" />
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      {select.open &&
        createPortal(
          <div {...select.popupProps}>
            <SelectOptionsAdapter
              select={select}
              optionRender={(option, { active }) => (
                <span
                  style={{
                    display: 'block',
                    padding: 8,
                    opacity: option.disabled ? 0.4 : 1,
                    background: active ? 'var(--dreadnought-select-hover)' : undefined,
                  }}
                >
                  {option.label}
                </span>
              )}
            />
            {select.state.filteredOptions.length === 0 && <p>Никого не нашли</p>}
          </div>,
          document.body,
        )}
    </div>
  );
}

export function PopoverComboboxDemo() {
  return (
    <Popover aria-label="Выбор участника" content={<PortaledCombobox />}>
      {(trigger) => <Button {...trigger}>Выбрать участника</Button>}
    </Popover>
  );
}
