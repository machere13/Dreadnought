import { getNextEnabledValue } from '#behaviors/getNextEnabledValue';

export interface CommandPaletteItem {
  value: string;
  label: string;
  href?: string;
  description?: string;
  keywords?: readonly string[];
  group?: string;
  disabled?: boolean;
}

export type CommandPaletteFilter = false | ((item: CommandPaletteItem, query: string) => boolean);

export interface CommandPaletteStateOptions {
  items: readonly CommandPaletteItem[];
  query?: string;
  activeValue?: string;
  filter?: CommandPaletteFilter;
}

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function getCommandPaletteState({
  items,
  query = '',
  activeValue,
  filter,
}: CommandPaletteStateOptions) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const groups = new Map<string | undefined, CommandPaletteItem[]>();
  for (const item of items) {
    if (filter === undefined && terms.length > 0) {
      const text = normalize([item.label, item.description, ...(item.keywords ?? [])].join(' '));
      if (!terms.every((term) => text.includes(term))) continue;
    }
    if (typeof filter === 'function' && !filter(item, query)) continue;
    const group = groups.get(item.group);
    if (group) group.push(item);
    else groups.set(item.group, [item]);
  }

  const visible = [...groups.values()].flat();
  const activeItem =
    visible.find((item) => item.value === activeValue && !item.disabled) ??
    visible.find((item) => !item.disabled);

  return {
    items: visible,
    groups,
    activeItem,
    navigate(direction: 'next' | 'previous') {
      return getNextEnabledValue(visible, activeItem?.value ?? '', direction);
    },
  };
}
