export function getAvatarGroupState<Item>(items: readonly Item[], maxCount = 3) {
  if (!Number.isSafeInteger(maxCount) || maxCount < 0) {
    throw new RangeError('maxCount must be a non-negative integer');
  }
  return {
    visible: items.slice(0, maxCount),
    overflow: items.slice(maxCount),
  };
}
