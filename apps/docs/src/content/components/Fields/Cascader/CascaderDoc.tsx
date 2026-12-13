import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc.ts';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { CascaderBasicDemo } from './CascaderBasicDemo.tsx';
import basicCode from './CascaderBasicDemo.tsx?raw';
import { CascaderFormDemo } from './CascaderFormDemo.tsx';
import formCode from './CascaderFormDemo.tsx?raw';

const doc: ComponentDoc = {
  ...getCatalogDoc('cascader'),
  title: 'Cascader',
  description:
    'Последовательный выбор одного пути в иерархии. Каждый уровень открывается в соседней колонке.',
  usage:
    'Подходит для адреса, категории товара или подразделения. Если нужно видеть несколько раскрытых веток одновременно или отметить несколько узлов, используйте TreeSelect.',
  primaryProps: [
    'options',
    'value',
    'defaultValue',
    'onValueChange',
    'allowClear',
    'displayRender',
  ],
  adapterDescription:
    'CascaderAdapter управляет колонками и фокусом через Popover. Для своей разметки используйте useCascader из @dreadnought/react/logic. Метод choose принимает номер уровня с нуля и ключ пункта, возвращает true при выборе конечного пункта.',
  notes: [
    'Ключи уникальны внутри одной колонки. Два города могут иметь пункт с одинаковым ключом, потому что в значении хранится весь путь.',
    'Стрелки вверх и вниз перемещают фокус, Home и End переходят к краям списка. Стрелка вправо открывает ветку, влево возвращает фокус к родителю. Enter выбирает пункт. Escape закрывает панель без изменения значения.',
    'При очистке onValueChange получает пустой массив. Если путь недоступен, поле показывает ключи и не отправляет их с формой.',
  ],
  examples: [
    {
      id: 'basic',
      title: 'Пункт выдачи',
      description:
        'Выберите «Россия», затем «Пермь». Код появится после выбора «Центр» или «Парк». Откройте другую ветку и нажмите Escape, чтобы сохранить прежний пункт.',
      demo: <CascaderBasicDemo />,
      code: basicCode,
    },
    {
      id: 'form',
      title: 'Категория проекта в форме',
      description:
        'Выберите «Разработка» → «Сайты» и нажмите «Сохранить». В поле виден последний уровень, а FormData.getAll возвращает оба ключа. «Сбросить» вернёт исходную категорию.',
      demo: <CascaderFormDemo />,
      code: formCode,
    },
  ],
};
export function CascaderPage() {
  return <ComponentPage component="cascader" doc={doc} />;
}
