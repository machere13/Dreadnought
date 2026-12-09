import { ListAdapter } from '@dreadnought/react/unstyled';
import type { ListAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/DataDisplay/List/List.module.css';

export type ListProps<Item> = ListAdapterProps<Item> & {
  bordered?: boolean;
  size?: 'default' | 'compact';
};

export function List<Item>({
  bordered = false,
  size = 'default',
  className,
  ...props
}: ListProps<Item>) {
  return (
    <ListAdapter
      {...props}
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-bordered={bordered || undefined}
      data-size={size}
    />
  );
}
