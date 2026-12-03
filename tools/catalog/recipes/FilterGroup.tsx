import { Button } from '@dreadnought/ui/react';

type FilterGroupProps<Value extends string> = {
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
};

export function FilterGroup<Value extends string>({
  label, options, value, onChange,
}: FilterGroupProps<Value>) {
  return (
    <div role="group" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {options.map(option => (
        <Button
          key={option.value}
          type="button"
          size="compact"
          variant={option.value === value ? 'primary' : 'outlined'}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
