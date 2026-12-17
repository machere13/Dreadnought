import { useState } from 'react';
import { Alert, Button, CommandPalette, Icon } from '@dreadnought/ui/react';
import { searchKnowledge } from '../../data/knowledge/search.ts';
import type { KnowledgeEntry } from '../../data/knowledge/types.ts';
import type { useKnowledge } from '../../data/knowledge/useKnowledge.ts';
import styles from './DocsSearch.module.css';

const shortcuts = [
  { label: 'Начало работы', href: '/getting-started/' },
  { label: 'Тема и токены', href: '/theming/' },
  { label: 'Свой компонент', href: '/custom-components/' },
].map(item => ({ ...item, value: item.href, group: 'Быстрые переходы' }));

function destinations(entries: KnowledgeEntry[], query: string) {
  const pages = new Map(entries
    .filter(entry => entry.sourceKind === 'guide' && entry.url.endsWith('-overview'))
    .map(entry => [entry.url.split('#')[0], entry.title]));
  const links = new Map<string, { value: string; label: string; href: string; description?: string }>();
  for (const result of searchKnowledge(entries, query, entries.length)) {
    if (links.has(result.url)) continue;
    const page = pages.get(result.url.split('#')[0]);
    let label = result.title;
    let description: string | undefined;
    if (result.sourceKind === 'guide') {
      if (page && page !== label) label = page + ' — ' + label;
      description = (result.text.startsWith(result.title)
        ? result.text.slice(result.title.length).trimStart()
        : result.text).slice(0, 150);
    } else if (result.id.includes(':react-ui:example:') && result.url.endsWith('-api')) {
      label = (page ?? result.keywords?.[0] ?? label) + ' — API';
    }
    links.set(result.url, {
      value: result.id,
      label,
      href: result.url,
      description,
    });
    if (links.size === 8) break;
  }
  return [...links.values()];
}

export function DocsSearch({ knowledge }: { knowledge: ReturnType<typeof useKnowledge> }) {
  const [query, setQuery] = useState('');
  const items = knowledge.error || knowledge.loading ? [] : query.trim()
    ? destinations(knowledge.entries, query)
    : shortcuts;
  return (
    <div className={styles.search} role="search" aria-label="Документация">
      <CommandPalette
        className={styles.palette}
        title="Поиск по документации"
        placeholder="Найти компонент или свойство"
        closeIcon={<Icon name="close" />}
        resultsLabel="Результаты поиска"
        shortcut
        filter={false}
        query={query}
        onQueryChange={setQuery}
        onOpenChange={(open) => {
          if (!open) setQuery('');
        }}
        items={items}
        loading={knowledge.loading}
        loadingContent="Загрузка поиска…"
        emptyContent={
          knowledge.error ? (
            <Alert
              type="error"
              description={knowledge.error}
              action={
                <Button size="compact" variant="secondary" onClick={knowledge.retry}>
                  Повторить
                </Button>
              }
            />
          ) : (
            'Ничего не найдено'
          )
        }
        onSelect={({ href }) => {
          if (href) window.location.assign(href);
        }}
      >
        {(trigger) => (
          <Button
            {...trigger}
            variant="outlined"
            size="compact"
            icon={<Icon name="search" />}
            aria-label="Поиск по документации"
            className={styles.trigger}
          >
            <span>Поиск<span className={styles.scope}> по документации</span></span>
          </Button>
        )}
      </CommandPalette>
    </div>
  );
}
