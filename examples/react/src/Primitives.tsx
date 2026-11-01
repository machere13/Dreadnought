import { useState } from 'react';
import { Badge, Button, CodeBlock, Input, TextArea } from '@dreadnought/ui/react';
import { ButtonAdapter } from '@dreadnought/react/unstyled';
import { useButton } from '@dreadnought/react/logic';

export function Primitives() {
  const [count, setCount] = useState(0);
  const [snippet, setSnippet] = useState('ready');
  const { buttonProps } = useButton({ onClick: () => setCount((value) => value + 1) });

  return (
    <div className="primitives-demo">
      <h1>Dreadnought: Button, Input, TextArea, Badge</h1>
      <section>
        <h2>Готовый компонент</h2>
        <div className="demo-row">
          <Button onClick={() => setCount((value) => value + 1)}>Нажать</Button>
          <Button disabled>Недоступна</Button>
          <Button loading>Загрузка</Button>
          <Button variant="outlined">Контурная</Button>
          <Button variant="ghosted">Без фона</Button>
        </div>
      </section>
      <section className="other-theme">
        <h2>Своя тема</h2>
        <Button variant="secondary" onClick={() => setCount((value) => value + 1)}>
          Нажать
        </Button>
      </section>
      <section>
        <h2>Своя разметка</h2>
        <div className="demo-row">
          <ButtonAdapter className="custom-button" onClick={() => setCount((value) => value + 1)}>
            ButtonAdapter
          </ButtonAdapter>
          <button {...buttonProps} className="custom-button">
            useButton
          </button>
        </div>
      </section>
      <p aria-live="polite">Нажатий: {count}</p>
      <section>
        <h2>Метки</h2>
        <div className="demo-row">
          <Badge icon={<span aria-hidden="true">★</span>}>Beta</Badge>
          <Badge appearance="outline">New</Badge>
          <Badge target={<Button aria-label="Уведомления, 3 новых">Уведомления</Button>}>3</Badge>
        </div>
      </section>
      <section>
        <h2>Текстовые поля</h2>
        <div className="demo-fields">
          <label htmlFor="demo-email">Электронная почта</label>
          <Input id="demo-email" type="email" placeholder="name@example.com" />
          <label htmlFor="demo-password">Пароль</label>
          <Input
            id="demo-password"
            type="password"
            passwordVisibilityLabels={{ show: 'Показать пароль', hide: 'Скрыть пароль' }}
          />
          <label htmlFor="demo-notes">Заметки</label>
          <TextArea
            id="demo-notes"
            rows={4}
            minRows={2}
            maxRows={8}
            placeholder="Можно растянуть мышкой"
          />
          <label htmlFor="demo-auto-notes">Автоматическая высота</label>
          <TextArea
            id="demo-auto-notes"
            rows={2}
            maxRows={6}
            autoSize
            placeholder="Растёт вместе с текстом"
          />
        </div>
      </section>
      <section>
        <h2>Код</h2>
        <Button
          variant="secondary"
          onClick={() => setSnippet((value) => (value === 'ready' ? 'adapter' : 'ready'))}
        >
          Сменить пример
        </Button>
        <CodeBlock
          language="tsx"
          code={
            snippet === 'ready'
              ? "import { Button } from '@dreadnought/ui/react';\n\n<Button>Нажать</Button>;\n"
              : "import { ButtonAdapter } from '@dreadnought/react/unstyled';\n\n<ButtonAdapter>Нажать</ButtonAdapter>;\n"
          }
        />
      </section>
    </div>
  );
}
