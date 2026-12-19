import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { SelectBasicDemo } from './SelectBasicDemo.tsx';
import basicCode from './SelectBasicDemo.tsx?raw';
import { SelectMultipleDemo } from './SelectMultipleDemo.tsx';
import multipleCode from './SelectMultipleDemo.tsx?raw';
import { SelectLimitsDemo } from './SelectLimitsDemo.tsx';
import limitsCode from './SelectLimitsDemo.tsx?raw';
import { SelectSearchDemo } from './SelectSearchDemo.tsx';
import searchCode from './SelectSearchDemo.tsx?raw';
import { SelectAppearanceDemo } from './SelectAppearanceDemo.tsx';
import appearanceCode from './SelectAppearanceDemo.tsx?raw';
import { SelectStatesDemo } from './SelectStatesDemo.tsx';
import statesCode from './SelectStatesDemo.tsx?raw';
import { SelectTagsDemo } from './SelectTagsDemo.tsx';
import tagsCode from './SelectTagsDemo.tsx?raw';
import { SelectPlacementDemo } from './SelectPlacementDemo.tsx';
import placementCode from './SelectPlacementDemo.tsx?raw';
import { SelectLargeDemo } from './SelectLargeDemo.tsx';
import largeCode from './SelectLargeDemo.tsx?raw';
import { SelectCompositionDemo } from './SelectCompositionDemo.tsx';
import compositionCode from './SelectCompositionDemo.tsx?raw';
import { SelectVirtualCompositionDemo } from './SelectVirtualCompositionDemo.tsx';
import virtualCompositionCode from './SelectVirtualCompositionDemo.tsx?raw';

export const selectDoc: ComponentDoc = {
  ...getCatalogDoc('select'),
  title: 'Select',
  usage:
    'Для выбора из заранее заданного списка, в том числе с поиском и несколькими значениями. Для списка команд используйте Dropdown, для иерархии — TreeSelect.',
  primaryProps: [
    'options',
    'value',
    'onValueChange',
    'multiple',
    'showSearch',
    'allowClear',
    'disabled',
    'loading',
  ],
  description: 'Поле выбора одного или нескольких вариантов из раскрывающегося списка.',
  adapterDescription: 'Адаптер сохраняет разметку и поведение выбора без оформления.',
  notes: [
    'value управляется приложением, defaultValue задаёт только начальный выбор.',
    'При одиночном выборе очистка возвращает null, при multiple — пустой массив.',
    'Не вкладывайте кнопки или ссылки в optionRender.',
    'Для вариантов произвольной высоты отключите виртуализацию через virtual={false}.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Один исполнитель',
      description:
        'Выберите имя, найдите его через поиск или очистите поле крестиком. Под полем показан текущий выбор. Борис недоступен. Значение хранится в React через value и onValueChange.',
      demo: <SelectBasicDemo />,
      code: basicCode,
    },
    {
      id: 'multiple',
      title: 'Несколько участников',
      description:
        'Выберите несколько имён. Крестик на метке удаляет одного участника; очистка поля удаляет всех. При multiple значение — массив строк.',
      demo: <SelectMultipleDemo />,
      code: multipleCode,
    },
    {
      id: 'limits',
      title: 'Количество меток и лимит выбора',
      description:
        'maxTagCount скрывает лишние метки, но сохраняет выбор. maxCount ограничивает сам выбор: удалите одного участника во втором поле, чтобы выбрать Дашу.',
      demo: <SelectLimitsDemo />,
      code: limitsCode,
    },
    {
      id: 'search',
      title: 'Поиск, группы и содержимое вариантов',
      description:
        'В первом поле найдите Анну по имени или коду anna; варианты показывают оба значения. Во втором поле участники разделены на команды — заголовки групп не выбираются.',
      demo: <SelectSearchDemo />,
      code: searchCode,
    },
    {
      id: 'appearance',
      title: 'Размер и оформление',
      description:
        'По умолчанию Select использует заливку (filled). В первом примере высота уменьшена через controlSize="compact", во втором убраны фон и рамка через variant="borderless".',
      demo: <SelectAppearanceDemo />,
      code: appearanceCode,
    },
    {
      id: 'states',
      title: 'Недоступность и загрузка',
      description:
        'Первое поле заблокировано. Откройте второе, чтобы увидеть сообщение загрузки. Это постоянная демонстрация состояния, а не реальный запрос.',
      demo: <SelectStatesDemo />,
      code: statesCode,
    },
    {
      id: 'tags',
      title: 'Свои метки',
      description:
        'tagRender заменяет метку выбранного участника. Здесь используются Badge и Mark; кнопка удаления сохраняет доступное имя и обработчик Select.',
      demo: <SelectTagsDemo />,
      code: tagsCode,
    },
    {
      id: 'placement',
      title: 'Положение списка',
      description:
        'Откройте список: он появится над полем по правому краю. Здесь автоперемещение отключено для демонстрации; обычно autoAdjustOverflow стоит оставить включённым.',
      demo: <SelectPlacementDemo />,
      code: placementCode,
    },
    {
      id: 'large',
      title: 'Длинный список',
      description:
        'Введите «Участник 9999» или прокрутите список. Поиск работает по всем 10 000 вариантам, а в разметке отображается только видимая часть.',
      demo: <SelectLargeDemo />,
      code: largeCode,
    },
    {
      id: 'composition',
      title: 'Свой компонент из публичного хука',
      description:
        'В первом поле откройте список и наберите «н», чтобы перейти к Нине; Enter подтвердит выбор. Во втором найдите и выберите нескольких участников: поиск сохраняет предыдущий выбор. useSelect даёт клавиатуру, ARIA и форму; SelectOptionsAdapter — готовый список. Передавайте props частей целиком, включая ref и обработчики; nativeProps нужны для отправки и сброса. В списке без поиска Home/End переходят к краям, набор букв ищет префикс с паузой 500 мс; повтор буквы перебирает совпадения. При поиске Home/End остаются клавишами редактирования текста. Удаление варианта из options не удаляет сохранённое значение: это решает владелец данных.',
      demo: <SelectCompositionDemo />,
      code: compositionCode,
    },
    {
      id: 'virtual-composition',
      title: 'Своя разметка и 10 000 вариантов',
      description:
        'Откройте список и нажмите End: активным станет участник 9999, поскольку последний недоступен. Enter подтвердит выбор. Home возвращает первый вариант. Прокрутите список вручную: активный пункт остаётся в DOM, но прокрутка не прыгает к нему. useSelect и SelectOptionsAdapter сохраняют это поведение при замене содержимого строк. Высота строки фиксирована — 32 px, окно 128 px, overscan 1. Для строк разной высоты отключите virtual. Скрытый select содержит только выбранные варианты; для нативного автозаполнения нужен virtual=false. Виртуализация сокращает DOM, но фильтрация и подготовка данных всё ещё проходят по всему массиву.',
      demo: <SelectVirtualCompositionDemo />,
      code: virtualCompositionCode,
    },
  ],
};

export function SelectPage() {
  return <ComponentPage component="select" doc={selectDoc} />;
}
