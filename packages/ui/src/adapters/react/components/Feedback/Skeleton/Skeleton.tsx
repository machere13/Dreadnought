import { SkeletonAdapter, type SkeletonAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/Feedback/Skeleton/Skeleton.module.css';

export type SkeletonProps = SkeletonAdapterProps;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <SkeletonAdapter {...props} className={[styles.root, className].filter(Boolean).join(' ')} />
  );
}
