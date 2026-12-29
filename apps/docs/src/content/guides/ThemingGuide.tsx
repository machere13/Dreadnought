import { useState } from 'react';
import { DocsShell } from '../../app/DocsShell.tsx';
import { Avatar, Badge, Breadcrumb, Button, Card, CodeBlock, Icon, Input, Table } from '@dreadnought/ui/react';
import styles from '../../shared/Documentation.module.css';

const copyLabels = { copy: 'Копировать', copied: 'Скопировано', error: 'Ошибка копирования' };

const globalCode = `/* theme.css — подключите после стандартной темы */
:root {
  --dreadnought-spacing-x4: 1.25rem;
}`;

const componentCode = `/* theme.css — все Button в проекте */
:root {
  --dreadnought-button-padding-x: var(--dreadnought-spacing-x2);
}`;

const instanceCssCode = `/* SaveButton.module.css — одна кнопка */
.special {
  --dreadnought-button-padding-x: var(--dreadnought-spacing-x4);
}`;

const instanceTsxCode = `import { Button } from '@dreadnought/ui/react';
import styles from './SaveButton.module.css';

<Button className={styles.special}>Одна кнопка</Button>`;

const nestedCode = `import { Breadcrumb } from '@dreadnought/ui/react';
import styles from './Navigation.module.css';

<Breadcrumb items={items} slotClassNames={{ current: styles.current }} />`;

const projects = [
  { id: 1, name: 'Редактор тем', status: 'В работе', phase: 'active', tone: 'violet' },
  { id: 2, name: 'Командная палитра', status: 'На проверке', phase: 'review', tone: 'blue' },
  { id: 3, name: 'Таблица данных', status: 'Готово', phase: 'done', tone: 'amber' },
];

function GraphiteDemo() {
  const [light, setLight] = useState(false);
  const [query, setQuery] = useState('');
  const visible = projects.filter(project => project.name.toLowerCase().includes(query.trim().toLowerCase()));

  return <section data-knowledge className={styles.section} aria-labelledby="graphite">
    <h2 id="graphite" className={styles.sectionTitle}>Стандартная тема «Графит»</h2>
    <p className={styles.bodyText}>У кнопок и полей общий радиус 8 px. Минимальная высота обычного поля составляет 38 px, на устройствах с основным сенсорным вводом — 44 px. Чтобы задать тему отдельному блоку, добавьте его контейнеру <code>data-dreadnought-surface="light"</code> или <code>data-dreadnought-surface="dark"</code>.</p>
    <div data-dreadnought-surface={light ? 'light' : 'dark'}>
      <Card>
        <div className={styles.demoStack}>
          <div className={styles.demoRow}>
            <Input prefix={<Icon name="search" />} aria-label="Поиск проектов" placeholder="Поиск проектов" value={query} onChange={event => setQuery(event.target.value)} />
            <Button onClick={() => setLight(!light)}>{light ? 'Тёмный фон' : 'Светлый фон'}</Button>
          </div>
          <Table aria-label="Проекты" rowKey="id" dataSource={visible} pagination={false} bordered={false}
            columns={[
              { key: 'name', title: 'Проект', render: (_, project) => (
                <span className={styles.projectTitle}>
                  <Avatar name={project.name} decorative size="compact" shape="square" data-tone={project.tone} />
                  <span>{project.name}</span>
                </span>
              ) },
              { key: 'status', title: 'Статус', width: 108, render: (_, project) => (
                <Badge appearance="ghosted" data-phase={project.phase}>{project.status}</Badge>
              ) },
            ]} />
        </div>
      </Card>
    </div>
    <p className={styles.bodyText}>У Avatar атрибут <code>data-tone</code> задаёт оттенок фона и инициалов. Доступны violet, blue, amber, mint и rose. У Badge с <code>appearance="ghosted"</code> атрибут <code>data-phase</code> меняет заполнение индикатора. Значения planned, active, review и done соответствуют этапам работы.</p>
  </section>;
}

function TokenDemo() {
  return <Card className={styles.demo}>
    <div className={styles.themeDemoScope}>
      <Button>Кнопка в области</Button>
      <Button variant="secondary">Другая кнопка</Button>
      <Button className={styles.special}>Одна кнопка</Button>
    </div>
    <p className={styles.demoResult}>В области изменён токен отступа Button; у последней кнопки он задан отдельно через className.</p>
  </Card>;
}

export function ThemingGuide() {
  return <article className={styles.article}>
    <Breadcrumb items={[{ label: 'Документация', href: '/' }, { label: 'Тема и токены' }]} aria-label="Путь по документации" />
    <div className={styles.pageHeading}>
      <h1 className={styles.title}>Тема и токены</h1>
      <p className={styles.lead}>Настраивайте внешний вид на нужном уровне: общая роль дизайн-системы, токен компонента или один экземпляр.</p>
    </div>

    <section className={styles.section} aria-labelledby="generator">
      <h2 className={styles.sectionTitle} id="generator">Генератор тем</h2>
      <p className={styles.bodyText}>Настройте светлую и тёмную темы, проверьте их на четырёх экранах и скачайте CSS. Для переключения задайте корневому элементу <code>data-dreadnought-surface="light"</code> или <code>data-dreadnought-surface="dark"</code>.</p>
      <div><Button href="/theming/builder/">Открыть генератор</Button></div>
      <details><summary>Как импортировать тему из Figma</summary><p className={styles.bodyText}>В Figma Desktop импортируйте tools/figma-theme/manifest.json через Plugins → Development. Запустите Dreadnought Theme Export, выберите Figma Variables, коллекцию и режим. Для сопоставления укажите в поле Web значение <code>var(--dreadnought-color-action-primary)</code> или используйте имя <code>colors/color-action-primary</code>. В генераторе выберите режим и нажмите «Импорт JSON». Подключите скачанный CSS после стандартной темы.</p></details>
      <details>
        <summary>Как перенести тему из генератора в Figma</summary>
        <p className={styles.bodyText}>
          Скачайте JSON в генераторе. Откройте Dreadnought Theme Export в Figma Desktop,
          выберите «Из генератора в Figma» и загрузите файл. Выберите тему и место записи.
          Нажмите «Проверить», сверьте названия переменных, режимы и значения. Для записи нажмите
          «Применить». Для второй темы повторите эти шаги.
        </p>
      </details>
    </section>
    <GraphiteDemo />

    <section data-knowledge className={styles.section} aria-labelledby="library-settings">
      <h2 id="library-settings" className={styles.sectionTitle}>Настройки библиотеки</h2>
      <p className={styles.bodyText}>Настройки применяются ко всей странице и не зависят от адаптера. По умолчанию заголовки и Button используют обычную ширину шрифта. Чтобы включить широкую ось <code>"wdth" 150</code>, вызовите в браузерной точке входа:</p>
      <CodeBlock code={`import { configureDreadnought } from '@dreadnought/ui';\n\nconfigureDreadnought({ wideTypography: true });`} language="ts" copyLabels={copyLabels} />
      <p className={styles.footnote}>Стандартная тема использует Inter без оси wdth: настройка ширины на него не влияет. Она работает с пользовательским шрифтом, поддерживающим wdth; false возвращает обычную ширину. При SSR настройка применяется после запуска браузерного кода.</p>
    </section>

    <section data-knowledge className={styles.section} aria-labelledby="token-chain">
      <h2 id="token-chain" className={styles.sectionTitle}>Как связаны значения</h2>
      <p className={styles.bodyText}>Глобальный <code>--dreadnought-spacing-x4</code> задаёт повторяемое значение. Токен <code>--dreadnought-button-padding-x</code> ссылается на него, а CSS-модуль Button читает токен компонента. Готовый импорт <code>@dreadnought/ui/react</code> уже подключает стандартные стили и тему.</p>
      <TokenDemo />
    </section>

    <section data-knowledge className={styles.section} aria-labelledby="global-tokens">
      <h2 id="global-tokens" className={styles.sectionTitle}>Общие токены</h2>
      <p className={styles.bodyText}>Меняйте значение в <code>:root</code>, если хотите обновить все места, которые используют эту роль. Подключите свой CSS-файл после стандартной темы; её повторно импортировать не нужно.</p>
      <CodeBlock code={globalCode} language="css" copyLabels={copyLabels} />
    </section>

    <section data-knowledge className={styles.section} aria-labelledby="motion-tokens">
      <h2 id="motion-tokens" className={styles.sectionTitle}>Анимации состояний</h2>
      <p className={styles.bodyText}>
        Токены <code>--dreadnought-motion-duration-fast</code>,{' '}
        <code>--dreadnought-motion-duration-state</code> и{' '}
        <code>--dreadnought-motion-duration-enter</code> задают длительность смены цвета,
        движения внутри компонента и открытия панели. Стандартные значения — 120, 180 и 220 мс.
      </p>
      <p className={styles.bodyText}>
        В Menu и Tree стрелка поворачивается при раскрытии ветки. В таблице и списках выбора
        плавно меняется фон строки, на графиках — подсветка активной точки или потока.
        Координаты данных и положение разделителя при перетаскивании обновляются сразу.
      </p>
      <p className={styles.bodyText}>
        При <code>prefers-reduced-motion: reduce</code> эти переходы отключаются. Открытие,
        закрытие и перевод фокуса работают сразу. Tooltip появляется без анимации.
      </p>
    </section>

    <section data-knowledge className={styles.section} aria-labelledby="component-tokens">
      <h2 id="component-tokens" className={styles.sectionTitle}>Токены компонента</h2>
      <p className={styles.bodyText}>Если отступ нужен другим только у всех кнопок, меняйте токен Button, а не общий <code>spacing-x4</code>. Компоненты, использующие общий токен, сохранят прежнее значение.</p>
      <CodeBlock code={componentCode} language="css" copyLabels={copyLabels} />
    </section>

    <section data-knowledge className={styles.section} aria-labelledby="instance-tokens">
      <h2 id="instance-tokens" className={styles.sectionTitle}>Один экземпляр</h2>
      <p className={styles.bodyText}>Передайте CSS Module через <code>className</code> и задайте токен на этой кнопке. Остальные кнопки не изменятся.</p>
      <div className={styles.startExamples}>
        <CodeBlock code={instanceCssCode} language="css" copyLabels={copyLabels} />
        <CodeBlock code={instanceTsxCode} language="tsx" copyLabels={copyLabels} />
      </div>
    </section>

    <section data-knowledge className={styles.section} aria-labelledby="non-token-styles">
      <h2 id="non-token-styles" className={styles.sectionTitle}>Если свойства нет среди токенов</h2>
      <p className={styles.bodyText}>Используйте свой класс без <code>!important</code>. Правила компонентов находятся в <code>@layer dreadnought</code>, поэтому обычный CSS вашего приложения может заменить отдельное свойство. Зачёркнутое правило библиотеки в DevTools в таком случае нормально.</p>
      <p className={styles.bodyText}>Для вложенной части используйте её публичный <code>className</code> или <code>slotClassNames</code>, если компонент их предоставляет. Не привязывайтесь к случайной DOM-вложенности или внутренним классам CSS Modules.</p>
      <CodeBlock code={nestedCode} language="tsx" copyLabels={copyLabels} />
      <p className={styles.footnote}>Нужна другая разметка или поведение? Возьмите неоформленный адаптер второго слоя. Примеры точек настройки есть на страницах <a href="/components/button/">Button</a> и <a href="/components/breadcrumb/">Breadcrumb</a>.</p>
    </section>
  </article>;
}

export function ThemingPage() {
  return <DocsShell section="theming"><ThemingGuide /></DocsShell>;
}
