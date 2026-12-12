import { useId } from 'react';
import { Select } from '@dreadnought/ui/react';

export function ControlledSelect({ value, onValueChange }: {
  value: string | null;
  onValueChange: (value: string | null) => void;
}) {
  const labelId = useId();
  return <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 6, minWidth: 0 }}>
    <span id={labelId}>Исполнитель</span>
    <Select aria-labelledby={labelId} value={value} onValueChange={onValueChange}
      options={[{ value: 'anna', label: 'Анна' }, { value: 'mira', label: 'Мира' }]} />
  </div>;
}
