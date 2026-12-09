import { DescriptionsAdapter, type DescriptionsAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/DataDisplay/Descriptions/Descriptions.module.css';

export type DescriptionsProps = DescriptionsAdapterProps & {
  layout?: 'horizontal' | 'vertical';
  bordered?: boolean;
};

export function Descriptions({
  layout = 'horizontal',
  bordered = false,
  className,
  ...props
}: DescriptionsProps) {
  return (
    <DescriptionsAdapter
      {...props}
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-layout={layout}
      data-bordered={bordered || undefined}
    />
  );
}
