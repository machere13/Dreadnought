import { EmptyAdapter, type EmptyAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/Feedback/Empty/Empty.module.css';

export type EmptyProps = EmptyAdapterProps;

export function Empty({ className, ...props }: EmptyProps) {
  return <EmptyAdapter {...props} className={[styles.root, className].filter(Boolean).join(' ')} />;
}
