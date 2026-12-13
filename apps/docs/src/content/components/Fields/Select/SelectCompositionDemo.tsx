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
      popup: {
        style: {
          position: 'fixed',
          inset: 'auto',
          margin: 0,
          padding: 'var(--dreadnought-select-popup-padding)',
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
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <div {...select.rootProps} style={{ width: 'min(100%, 16rem)' }}>
        <Input
          {...select.controlProps}
          style={{ width: '100%' }}
          placeholder={multiple ? 'Найти участника' : 'Выберите исполнителя'}
        />
        <select {...select.nativeProps}>
          {!multiple && <option value="" />}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <div {...select.popupProps}>
          {select.state.filteredOptions.length === 0 && <div role="status">Нет вариантов</div>}
          <SelectOptionsAdapter
            select={select}
            optionRender={(option, { active, selected }) => (
              <span
                style={{
                  display: 'block',
                  padding: '8px 12px',
                  borderRadius: 'var(--dreadnought-select-option-radius)',
                  background: active ? 'var(--dreadnought-select-hover)' : undefined,
                  opacity: option.disabled ? 0.4 : 1,
                  cursor: option.disabled ? 'not-allowed' : 'pointer',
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
        Очистить
      </Button>
      <p role="status" style={{ width: '100%', margin: 0 }}>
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
