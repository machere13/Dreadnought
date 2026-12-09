import { StatisticAdapter, type StatisticAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/DataDisplay/Statistic/Statistic.module.css';

export type StatisticProps = StatisticAdapterProps & {
  variant?: 'outlined' | 'plain';
};

export function Statistic({ variant = 'outlined', className, ...props }: StatisticProps) {
  return (
    <StatisticAdapter
      {...props}
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-variant={variant}
    />
  );
}
