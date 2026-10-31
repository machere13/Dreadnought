import { useSelect } from '@dreadnought/react/logic';
import { SelectOptionsAdapter } from '@dreadnought/react/unstyled';
import { Button, Input } from '@dreadnought/ui/react';

const options = Array.from({ length: 10000 }, (_, index) => ({
  value: String(index),
  label: `Участник ${index + 1}`,
  disabled: index === 9999,
}));

export function SelectVirtualCompositionDemo() {
  const select = useSelect({
    options,
    name: 'virtual-assignee',
    'aria-label': 'Исполнитель из 10 000',
    virtual: { itemHeight: 32, height: 128, overscan: 1 },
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
    <form onSubmit={(event) => event.preventDefault()} style={{ maxWidth: '32rem' }}>
      <div {...select.rootProps}>
        <Input {...select.controlProps} placeholder="Откройте список, нажмите End" />
        <select {...select.nativeProps}>
          <option value="" />
          {[...select.nativeOptions.selected, ...select.nativeOptions.additional].map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <div {...select.popupProps}>
          <SelectOptionsAdapter
            select={select}
            optionRender={(option, { active, selected }) => (
              <span
                style={{
                  display: 'block',
                  padding: '4px 8px',
                  lineHeight: '24px',
                  boxSizing: 'border-box',
                  opacity: option.disabled ? 0.4 : 1,
                  background: active ? 'var(--dreadnought-select-hover)' : undefined,
                }}
              >
                {selected ? '✓ ' : ''}
                {option.label}
              </span>
            )}
          />
        </div>
      </div>
      <Button {...select.clearProps} variant="secondary">
        Очистить выбор
      </Button>
      <p role="status">Выбрано: {select.state.selectedOptions[0]?.label ?? 'никого'}</p>
    </form>
  );
}
