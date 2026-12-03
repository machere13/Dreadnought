import { type Key, type ReactNode } from 'react';

type SectionListProps<Item> = {
  sections: readonly { id: Key; title: string; items: readonly Item[] }[];
  itemKey: (item: Item) => Key;
  renderItem: (item: Item) => ReactNode;
  empty: ReactNode;
};

export function SectionList<Item>({ sections, itemKey, renderItem, empty }: SectionListProps<Item>) {
  const visible = sections.filter(section => section.items.length > 0);
  if (!visible.length) return <p role="status">{empty}</p>;

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {visible.map(section => (
        <section key={section.id}>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.125rem', fontWeight: 700 }}>{section.title}</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {section.items.map(item => (
              <li key={itemKey(item)} style={{
                borderBlockStart: '1px solid var(--dreadnought-color-border-default, #555)',
                paddingBlock: 8,
                overflowWrap: 'anywhere',
              }}>
                {renderItem(item)}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
