import { Icon } from '../../DataDisplay/Icon/Icon.tsx';
import { StepsAdapter, type StepsAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/Navigation/Steps/Steps.module.css';

export type StepsProps = StepsAdapterProps & {
  orientation?: 'horizontal' | 'vertical';
};

export function Steps({ orientation = 'horizontal', className, ...props }: StepsProps) {
  return (
    <StepsAdapter
      completeIndicator={
        <span data-slot="complete-indicator" aria-hidden="true">
          <Icon name="check" />
        </span>
      }
      {...props}
      className={[styles.root, className].filter(Boolean).join(' ')}
      data-orientation={orientation}
    />
  );
}
