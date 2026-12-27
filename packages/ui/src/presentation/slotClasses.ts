export function mergeSlotClasses<T extends Record<string, string>>(
  base: T,
  custom?: Partial<Record<keyof T, string>>,
) {
  if (!custom) return base;
  const result: Record<string, string> = { ...base };
  for (const key of Object.keys(base)) {
    const extra = custom[key]?.trim();
    if (extra) result[key] = [base[key], extra].filter(Boolean).join(' ');
  }
  return result as Record<keyof T, string>;
}
