export interface AvatarOptions {
  name: string;
  decorative?: boolean;
}

export function getAvatarState({ name, decorative = false }: AvatarOptions) {
  const label = name.trim();
  const words = label.split(/\s+/);
  const parts = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  const initials = parts.map((part) => Array.from(part ?? '')[0]).join('').toUpperCase();
  return {
    initials: initials || '?',
    rootProps: decorative
      ? { 'aria-hidden': true as const }
      : { role: 'img' as const, 'aria-label': label || 'Пользователь' },
  };
}
