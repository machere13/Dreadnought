export type SkeletonVariant = 'text' | 'block' | 'circle';

export type SkeletonStateOptions = {
  variant?: SkeletonVariant;
  count?: number;
};

export function getSkeletonState({ variant = 'text', count = 1 }: SkeletonStateOptions = {}) {
  return {
    variant,
    count: Number.isFinite(count) ? Math.min(100, Math.max(1, Math.trunc(count))) : 1,
    shapeProps: { 'aria-hidden': true as const },
  };
}
