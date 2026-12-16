import { useState } from 'react';
import { LineChart, Switch, Tabs } from '@dreadnought/ui/react';
import { ToolbarVerticalDemo } from '../content/components/Controls/Toolbar/ToolbarVerticalDemo';
import { TableSortDemo } from '../content/components/DataDisplay/Table/TableSortDemo';
import { ProgressValueDemo } from '../content/components/Feedback/Progress/ProgressValueDemo';
import { SplitterDemo } from '../content/components/Layout/Splitter/SplitterDemo';
import { TreeSelectionDemo } from '../content/components/Navigation/Tree/TreeSelectionDemo';
import { DrawerProfileDemo } from '../content/components/Overlays/Drawer/DrawerProfileDemo';
import { CardHeaderDemo } from '../content/components/Surfaces/Card/CardHeaderDemo';
import { SelectDemo } from './Examples';
import { play } from './sound';
import styles from './Showcase.module.css';

export type CatalogLink = { family: string; name: string; docsUrl: string };

const series = [
  { id: 'plan', label: 'План', data: [24, 42, 38, 72, 65].map((y, i) => ({ x: i + 1, y })) },
  { id: 'actual', label: 'Факт', data: [40, 30, 65, 50, 80].map((y, i) => ({ x: i + 1, y })) },
];

function OrdersChart() {
  const [table, setTable] = useState(false);
  return (
    <LineChart
      label="Заказы по дням"
      series={series}
      xLabel="День"
      yLabel="Заказы"
      xDomain={[1, 5]}
      yDomain={[0, 100]}
      formatX={(day) => 'День ' + day}
      zoom={false}
    >
      <LineChart.Plot />
      <LineChart.Legend />
      <Switch
        checked={table}
        onChange={(event) => {
          setTable(event.currentTarget.checked);
          play(event.currentTarget.checked ? 'on' : 'off');
        }}
      >
        Показать таблицу
      </Switch>
      {table && <LineChart.Table />}
      <LineChart.Empty />
    </LineChart>
  );
}

const sections = [
  {
    family: 'DataDisplay',
    label: 'Данные',
    name: 'Table',
    Demo: TableSortDemo,
    hint: 'Нажмите на заголовки столбцов, чтобы отсортировать участников по команде и имени.',
  },
  {
    family: 'Fields',
    label: 'Поля',
    name: 'Select',
    Demo: SelectDemo,
    hint: 'Найдите участника по имени. Попробуйте изменить размер и заливку поля.',
  },
  {
    family: 'Visualization',
    label: 'Графики',
    name: 'LineChart',
    Demo: OrdersChart,
    hint: 'Выберите «План» или «Факт» в легенде, чтобы скрыть или вернуть линию.',
  },
  {
    family: 'Navigation',
    label: 'Навигация',
    name: 'Tree',
    Demo: TreeSelectionDemo,
    hint: 'Раскройте ветку дерева и выберите раздел документации.',
  },
  {
    family: 'Overlays',
    label: 'Всплывающие окна',
    name: 'Drawer',
    Demo: DrawerProfileDemo,
    hint: 'Откройте профиль и измените имя. Сохраните изменения или закройте панель без сохранения.',
  },
  {
    family: 'Feedback',
    label: 'Обратная связь',
    name: 'Progress',
    Demo: ProgressValueDemo,
    hint: 'Увеличьте загрузку до 100% и проверьте, как меняется индикатор.',
  },
  {
    family: 'Controls',
    label: 'Управление',
    name: 'Toolbar',
    Demo: ToolbarVerticalDemo,
    hint: 'Измените масштаб текста. Между кнопками можно перемещаться стрелками.',
  },
  {
    family: 'Layout',
    label: 'Раскладка',
    name: 'Splitter',
    Demo: SplitterDemo,
    hint: 'Перетащите разделитель или выделите его клавишей Tab и нажимайте стрелки.',
  },
  {
    family: 'Surfaces',
    label: 'Поверхности',
    name: 'Card',
    Demo: CardHeaderDemo,
    hint: 'Раскройте подробности с помощью кнопки в шапке карточки.',
  },
];

export function Showcase({ components }: { components: CatalogLink[] }) {
  const [active, setActive] = useState(sections[0].family);
  return (
    <Tabs
      value={active}
      onValueChange={(next) => {
        setActive(next);
        play('navigate');
      }}
    >
      <Tabs.List aria-label="Категории компонентов" moreLabel="Другие категории">
        {sections.map(({ family, label }) => (
          <Tabs.Tab key={family} value={family}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {sections.map(({ family, name, hint, Demo }) => (
        <Tabs.Panel key={family} value={family} mountPolicy="lazy">
          <div className={styles.stage}>
            <div className={styles.caption}>
              <h3>{name}</h3>
              <p>{hint}</p>
            </div>
            <div className={styles.preview}>
              <div>
                <Demo />
              </div>
            </div>
            <nav className={styles.directory} aria-label="Документация компонентов категории">
              <strong>Документация</strong>
              <div>
                {components
                  .filter((item) => item.family === family)
                  .map((item) => (
                    <a key={item.name} href={item.docsUrl}>
                      {item.name}
                    </a>
                  ))}
              </div>
            </nav>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
