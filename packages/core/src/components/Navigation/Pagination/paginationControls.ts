export function parsePaginationPage(draft: string) {
  const text = draft.trim();
  const page = Number(text);
  return /^\d+$/.test(text) && Number.isSafeInteger(page) && page > 0 ? page : undefined;
}

export function getPaginationSizes(
  pageSize: number,
  options: readonly number[] = [10, 20, 50, 100],
) {
  const sizes = [...new Set([...options, pageSize])].sort((a, b) => a - b);
  if (sizes.some((size) => !Number.isSafeInteger(size) || size < 1))
    throw new RangeError('pageSizeOptions must contain positive safe integers.');
  return sizes;
}
