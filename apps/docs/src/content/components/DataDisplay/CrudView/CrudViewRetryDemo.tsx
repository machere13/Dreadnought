import { CrudView, Button } from '@dreadnought/ui/react';
const projects = [{ id: 'library', name: 'Библиотека' }];
export function CrudViewRetryDemo() {
  return (
    <CrudView
      title="Проекты"
      rowKey={(row) => row.id}
      load={async () => projects}
      fields={[{ key: 'name', label: 'Проект', required: true }]}
      actions={({ reload }) => (
        <Button variant="outlined" onClick={reload}>
          Вернуть исходные данные
        </Button>
      )}
      onSave={async ({ name = '' }, record) => {
        if (name.trim() === 'Архив') throw Error('Это название занято');
        return { id: record?.id ?? crypto.randomUUID(), name: name.trim() };
      }}
    />
  );
}
