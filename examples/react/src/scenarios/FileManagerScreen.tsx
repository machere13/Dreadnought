import { getFilterBarItems, type FilterBarValue } from '@dreadnought/core';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Breadcrumb,
  Button,
  Card,
  Dropdown,
  FilterBar,
  Splitter,
  Table,
  Tree,
} from '@dreadnought/ui/react';
import { copyName, folderChildren, folderPath, folders, initialFiles } from './fileFixtures.ts';
import type { FileEntry } from './fileFixtures.ts';
import common from './scenarios.module.css';
import styles from './workspace.module.css';

export function FileManagerScreen() {
  const [folder, setFolder] = useState('root');
  const [files, setFiles] = useState(initialFiles);
  const [expanded, setExpanded] = useState(['root', 'docs']);
  const [filters, setFilters] = useState<FilterBarValue>({ query: '', filters: {} });
  const [selected, setSelected] = useState<string | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [compact, setCompact] = useState(
    () => window.matchMedia?.('(max-width: 48rem)').matches ?? false,
  );
  const focusContent = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const sequence = useRef(1);
  useEffect(() => {
    const media = window.matchMedia?.('(max-width: 48rem)');
    if (!media) return;
    const change = () => setCompact(media.matches);
    change();
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  useLayoutEffect(() => {
    if (focusContent.current) {
      focusContent.current = false;
      heading.current?.focus();
    }
  }, [folder]);
  function navigate(id: string, focus = true) {
    focusContent.current = focus;
    setFolder(id);
    setSelected(null);
    setFilters({ query: '', filters: {} });
    setMenu(null);
    setMessage('');
  }
  function open(entry: FileEntry) {
    if (entry.kind === 'folder') navigate(entry.id);
    else {
      setSelected(entry.id);
      setMessage(`Открыт файл: ${entry.name}`);
    }
  }
  function duplicate(entry: FileEntry) {
    const id = `copy-${sequence.current++}`;
    setFiles((current) => [...current, { ...entry, id, name: copyName(entry, current) }]);
    setSelected(id);
    setFilters({ query: '', filters: {} });
    setMessage('Копия файла создана');
  }
  const path = folderPath(folder);
  const entries = [
    ...folderChildren(path[path.length - 1]),
    ...files.filter((file) => file.parent === folder),
  ];
  const filtered = getFilterBarItems(entries, filters, {
    getSearchText: (entry) => entry.name,
    filters: { kind: (entry) => entry.kind },
  });
  const preview = files.find((file) => file.id === selected);
  return (
    <div className={common.screen}>
      <header>
        <p className={common.eyebrow}>Рабочее пространство</p>
        <h1>Файлы</h1>
        <p>Папки, документы и быстрый предпросмотр.</p>
      </header>
      <Splitter
        key={compact ? 'vertical' : 'horizontal'}
        orientation={compact ? 'vertical' : 'horizontal'}
        defaultSize={240}
        minSize={compact ? 120 : 180}
        maxSize={compact ? 300 : 400}
        minSecondarySize={compact ? 360 : 260}
        style={{ height: compact ? 740 : 540 }}
        slotProps={{ separator: { 'aria-label': 'Размер дерева папок' } }}
        primary={
          <>
            <h2 className={styles.paneTitle}>Папки</h2>
            <Tree
              selectable
              records={[folders[0]]}
              getKey={(entry) => entry.id}
              getChildren={folderChildren}
              getLabel={(entry) => entry.name}
              expandedKeys={expanded}
              onExpandedKeysChange={setExpanded}
              selectedKeys={[folder]}
              onSelectedKeysChange={(keys) => {
                if (keys[0]) navigate(keys[0], false);
              }}
              aria-label="Дерево папок"
            />
          </>
        }
        secondary={
          <div className={common.stack}>
            {path.length > 1 && (
              <Breadcrumb
                aria-label="Путь к папке"
                items={path.map((entry, index) => ({
                  label:
                    index === path.length - 1 ? (
                      entry.name
                    ) : (
                      <Button variant="ghosted" size="compact" onClick={() => navigate(entry.id)}>
                        {entry.name}
                      </Button>
                    ),
                }))}
              />
            )}
            <h2 ref={heading} tabIndex={-1} className={styles.paneTitle}>
              {path[path.length - 1].name}
            </h2>
            <FilterBar
              searchLabel="Поиск файлов"
              placeholder="Имя в текущей папке"
              value={filters}
              onValueChange={setFilters}
              filters={[
                {
                  key: 'kind',
                  label: 'Тип объекта',
                  options: [
                    { value: 'file', label: 'Файлы' },
                    { value: 'folder', label: 'Папки' },
                  ],
                },
              ]}
            />
            <Table
              aria-label="Список файлов"
              bordered
              pagination={false}
              rowKey="id"
              dataSource={filtered}
              scroll={{ x: 580 }}
              locale={{ emptyText: entries.length ? 'Ничего не найдено' : 'Папка пуста' }}
              rowSelection={{
                type: 'radio',
                selectedRowKeys: selected ? [selected] : [],
                onChange: (keys) => setSelected(String(keys[0] ?? '')),
                getCheckboxProps: (entry) => ({ disabled: entry.kind === 'folder' }),
              }}
              onRow={(entry) => ({
                onDoubleClick: () => open(entry),
                onContextMenu: (event) => {
                  event.preventDefault();
                  setMenu(entry.id);
                },
                onKeyDown: (event) => {
                  if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
                    event.preventDefault();
                    setMenu(entry.id);
                  }
                },
              })}
              columns={[
                {
                  key: 'name',
                  title: 'Имя',
                  width: 280,
                  render: (_value, entry) => (
                    <Button
                      variant="ghosted"
                      aria-label={`Открыть ${entry.name}`}
                      onClick={() => open(entry)}
                    >
                      {entry.name}
                    </Button>
                  ),
                },
                {
                  key: 'size',
                  title: 'Размер',
                  width: 100,
                  render: (_value, entry) => entry.size ?? 'Папка',
                },
                {
                  key: 'actions',
                  title: 'Действия',
                  width: 160,
                  render: (_value, entry) => (
                    <Dropdown
                      open={menu === entry.id}
                      onOpenChange={(value) => setMenu(value ? entry.id : null)}
                      initialFocus="first"
                      aria-label={`Действия: ${entry.name}`}
                      items={[
                        {
                          value: 'open',
                          label: entry.kind === 'folder' ? 'Открыть папку' : 'Предпросмотр',
                        },
                        {
                          value: 'copy',
                          label: 'Создать копию',
                          disabled: entry.kind === 'folder',
                        },
                      ]}
                      onAction={(action) => {
                        if (action === 'open') open(entry);
                        if (action === 'copy' && entry.kind === 'file') duplicate(entry);
                      }}
                    >
                      {(trigger) => (
                        <Button
                          {...trigger}
                          variant="ghosted"
                          aria-label={`Действия ${entry.name}`}
                        >
                          Действия
                        </Button>
                      )}
                    </Dropdown>
                  ),
                },
              ]}
            />
          </div>
        }
      />
      <section aria-label="Предпросмотр">
        <Card title={preview ? preview.name : 'Предпросмотр'}>
          {preview ? (
            <p>{preview.text}</p>
          ) : (
            <p className={common.muted}>Выберите файл в списке, чтобы прочитать его содержимое.</p>
          )}
        </Card>
      </section>
      <p role="status">{message || `Элементов в папке: ${entries.length}`}</p>
    </div>
  );
}
