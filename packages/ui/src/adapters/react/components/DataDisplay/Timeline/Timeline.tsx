import { TimelineAdapter, type TimelineAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/DataDisplay/Timeline/Timeline.module.css';

export type TimelineProps = TimelineAdapterProps;

export function Timeline({ className, ...props }: TimelineProps) {
  return (
    <TimelineAdapter {...props} className={[styles.root, className].filter(Boolean).join(' ')} />
  );
}
