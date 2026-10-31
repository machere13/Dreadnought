import { SplitterAdapter } from '@dreadnought/react/unstyled';
import type { SplitterAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/Layout/Splitter/Splitter.module.css';

export type SplitterProps = SplitterAdapterProps;

export function Splitter({ className, slotProps = {}, ...props }: SplitterProps) {
  const classes = (...values: (string | undefined)[]) => values.filter(Boolean).join(' ');
  return (
    <SplitterAdapter
      {...props}
      className={classes(styles.root, className)}
      slotProps={{
        primary: {
          ...slotProps.primary,
          className: classes(styles.panel, slotProps.primary?.className),
        },
        secondary: {
          ...slotProps.secondary,
          className: classes(styles.panel, slotProps.secondary?.className),
        },
        separator: {
          ...slotProps.separator,
          className: classes(styles.separator, slotProps.separator?.className),
        },
      }}
    />
  );
}
