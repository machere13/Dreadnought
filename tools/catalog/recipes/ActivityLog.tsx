import { useState } from 'react';
import { FilterGroup } from './FilterGroup';
import { SectionList } from './SectionList';

type Activity = [name: string, category: string, timestamp: string, detail: string];
type ActivityLogProps = {
  rows: readonly Activity[];
  categories: readonly string[];
  all: string;
  empty: string;
};

export function ActivityLog({ rows, categories, all, empty }: ActivityLogProps) {
  const [selected, setSelected] = useState('');
  const options = [{ value: '', label: all }, ...categories.map(category => ({
    value: category,
    label: category,
  }))];
  const sorted = rows
    .map((row, id) => ({ row, id }))
    .filter(({ row }) => !selected || row[1] === selected)
    .sort((a, b) => b.row[2].localeCompare(a.row[2]));
  const groups = new Map<string, typeof sorted>();
  for (const entry of sorted) {
    const date = entry.row[2].slice(0, 10);
    if (!groups.has(date)) groups.set(date, []);
    groups.get(date)!.push(entry);
  }
  const sections = [...groups].map(([id, items]) => ({
    id,
    title: id.split('-').reverse().join('.'),
    items,
  }));
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <FilterGroup label={all} options={options} value={selected} onChange={setSelected} />
      <SectionList
        sections={sections}
        itemKey={entry => entry.id}
        empty={empty}
        renderItem={({ row: [name, category, timestamp, detail] }) => (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(5ch, 0.3fr) minmax(7ch, 0.3fr)',
            alignItems: 'baseline',
            gap: 12,
            fontVariantNumeric: 'tabular-nums',
          }}>
            <div>
              <strong>{name}</strong>
              <div style={{ color: 'var(--dreadnought-color-text-secondary, #bdbdbd)', fontSize: '0.875rem' }}>{category}</div>
            </div>
            <time dateTime={timestamp}>{timestamp.slice(11)}</time>
            <strong style={{ textAlign: 'end' }}>{detail}</strong>
          </div>
        )}
      />
    </div>
  );
}
