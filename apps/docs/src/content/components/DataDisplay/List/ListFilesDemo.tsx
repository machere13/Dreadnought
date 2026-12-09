import { useState } from 'react';
import { Button, List } from '@dreadnought/ui/react';

const initialFiles = [
  { id: 'spec', name: 'Требования.md', folder: 'Проект', size: '12 КБ' },
  { id: 'layout', name: 'Макет.fig', folder: 'Проект', size: '1,4 МБ' },
  { id: 'notes', name: 'Заметки.txt', folder: 'Архив', size: '3 КБ' },
];

export function ListFilesDemo() {
  const [showFiles, setShowFiles] = useState(true);
  const [preview, setPreview] = useState('');
  return (
    <>
      <Button
        size="compact"
        variant="ghosted"
        onClick={() => {
          setShowFiles((visible) => !visible);
          setPreview('');
        }}
      >
        {showFiles ? 'Очистить список' : 'Восстановить список'}
      </Button>
      <List
        aria-label="Файлы проекта"
        bordered
        size="compact"
        items={showFiles ? initialFiles : []}
        getKey={(file) => file.id}
        getGroup={(file) => file.folder}
        renderItem={(file) => file.name}
        renderDescription={(file) => file.size}
        renderActions={(file) => (
          <Button
            size="compact"
            variant="outlined"
            aria-label={'Открыть ' + file.name}
            onClick={() => setPreview(file.name)}
          >
            Открыть
          </Button>
        )}
        emptyContent="В списке больше нет файлов."
      />
      {preview && <p role="status">Выбран файл {preview}</p>}
    </>
  );
}
