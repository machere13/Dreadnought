import { useState } from 'react';
import { Button, Popconfirm } from '@dreadnought/ui/react';

export function PopconfirmBasicDemo() {
  const [archived, setArchived] = useState(false);
  return (
    <div>
      <Popconfirm
        title={archived ? 'Вернуть проект в работу?' : 'Переместить проект в архив?'}
        confirmLabel={archived ? 'Вернуть' : 'В архив'}
        onConfirm={() => setArchived(!archived)}
      >
        {(trigger) => <Button {...trigger}>{archived ? 'Восстановить' : 'Архивировать'}</Button>}
      </Popconfirm>
      <p role="status">{archived ? 'Проект в архиве' : 'Проект в работе'}</p>
    </div>
  );
}
