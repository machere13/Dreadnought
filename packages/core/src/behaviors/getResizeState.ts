export interface ResizeStateOptions {
  available: number;
  minSize?: number;
  maxSize?: number;
  minSecondarySize?: number;
}

export function getResizeState(size: number, options: ResizeStateOptions) {
  const { available, minSize = 0, maxSize, minSecondarySize = 0 } = options;
  if (![size, available, minSize, maxSize ?? available, minSecondarySize].every(Number.isFinite)) {
    throw new TypeError('Resize size and bounds must be finite.');
  }
  if (
    available < 0 ||
    minSize < 0 ||
    minSecondarySize < 0 ||
    (maxSize !== undefined && maxSize < minSize)
  ) {
    throw new RangeError('Resize bounds must be nonnegative and maxSize >= minSize.');
  }
  const max = Math.max(0, Math.min(maxSize ?? available, available - minSecondarySize));
  const min = Math.min(minSize, max);
  return { size: Math.max(min, Math.min(max, size)), min, max };
}
