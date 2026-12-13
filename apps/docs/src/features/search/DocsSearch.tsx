import { useState } from 'react';
import { Alert, Button, CommandPalette, Icon } from '@dreadnought/ui/react';
import { searchKnowledge } from '../../data/knowledge/search.ts';
import type { useKnowledge } from '../../data/knowledge/useKnowledge.ts';
import styles from './DocsSearch.module.css';

export function DocsSearch({ knowledge }: { knowledge: ReturnType<typeof useKnowledge> }) {
  const [query, setQuery] = useState('');
  const results = knowledge.error ? [] : searchKnowledge(knowledge.entries, query);
  return (
    <div className={styles.search} role="search" aria-label="Документация">
      <CommandPalette
        title="Поиск по документации"
        placeholder="Название компонента или свойства"
        resultsLabel="Результаты поиска"
        shortcut
        filter={false}
        query={query}
        onQueryChange={setQuery}
        onOpenChange={(open) => {
          if (!open) setQuery('');
        }}
        items={results.map((result) => ({
          value: result.id,
          label: result.title,
          href: result.url,
          description: result.text.slice(0, 150),
        }))}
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
          ) : query.trim() ? (
            'Ничего не найдено'
          ) : (
            'Введите название компонента или свойства.'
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
