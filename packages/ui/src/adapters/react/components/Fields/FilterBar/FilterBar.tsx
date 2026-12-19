import { FilterBarAdapter, type FilterBarAdapterProps } from '@dreadnought/react/unstyled';
import { Button } from '../../Controls/Button/Button.tsx';
import { Input } from '../Input/Input.tsx';
import { Select } from '../Select/Select.tsx';
import styles from '#presentation/Fields/FilterBar/FilterBar.module.css';

export type FilterBarProps = FilterBarAdapterProps;

export function FilterBar({
  className,
  renderSearch,
  renderFilter,
  renderAction,
  ...props
}: FilterBarProps) {
  return (
    <FilterBarAdapter
      {...props}
      className={[styles.root, className].filter(Boolean).join(' ')}
      renderSearch={
        renderSearch ??
        ((control) => (
          <Input
            {...control}
            prefix={
              control.value ? (
                <span className={styles.queryLabel}>
                  {control.placeholder || control['aria-label']}
                </span>
              ) : null
            }
            allowClear
            clearLabel="Очистить поиск"
          />
        ))
      }
      renderFilter={renderFilter ?? ((control) => <Select {...control} />)}
      renderAction={
        renderAction ??
        ((control, action) =>
          action === 'reset' ? (
            <Button {...control} variant="outlined" />
          ) : (
            <Button {...control} size="compact" variant="secondary" />
          ))
      }
    />
  );
}
