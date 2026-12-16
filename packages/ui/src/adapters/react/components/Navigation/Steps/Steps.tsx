import marks from '#presentation/Selection.module.css';
import { StepsAdapter, type StepsAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/Navigation/Steps/Steps.module.css';

export type StepsProps = StepsAdapterProps & {
  orientation?: 'horizontal' | 'vertical';
};

export function Steps({ orientation = 'horizontal', className, ...props }: StepsProps) {
  return (
    <StepsAdapter
      {...props}
      className={[styles.root, marks.steps, className].filter(Boolean).join(' ')}
      data-orientation={orientation}
    />
  );
}
