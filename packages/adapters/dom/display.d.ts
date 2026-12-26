export type AvatarMember = { id: string; name: string; src?: string };
export function markParts(text: string, query?: string): string[];
export function badgeText(
  label: string,
  count: number | undefined,
  max: number,
  showZero: boolean,
): string;
export function copyCode(code: string, notify: (ok: boolean | null) => void): () => void;
