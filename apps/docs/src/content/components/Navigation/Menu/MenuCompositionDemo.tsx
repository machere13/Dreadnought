import { useState } from 'react';
import { useMenu } from '@dreadnought/react/logic';
import { Button } from '@dreadnought/ui/react';

const items = [
  { value: 'save', label: 'Сохранить' },
  { value: 'delete', label: 'Удалить', disabled: true },
  { value: 'copy', label: 'Копировать' },
];

export function MenuCompositionDemo() {
  const [action, setAction] = useState('—');
  const menu = useMenu({
    items,
    onAction: setAction,
    'aria-label': 'Свои команды',
    style: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  });
  return (
    <>
      <div {...menu.rootProps}>
        {menu.rows.map((row) => (
          <Button key={row.key} {...menu.getItemProps(row.key)} variant="outlined">
            <strong>{row.record.label}</strong>
          </Button>
        ))}
      </div>
      <p>Последняя команда: {action}</p>
    </>
  );
}
