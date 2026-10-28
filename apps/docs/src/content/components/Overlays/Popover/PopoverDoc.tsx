import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { PopoverProfileDemo } from './PopoverProfileDemo.tsx';
import profileCode from './PopoverProfileDemo.tsx?raw';
import { PopoverControlledDemo } from './PopoverControlledDemo.tsx';
import controlledCode from './PopoverControlledDemo.tsx?raw';
import { PopoverPlacementDemo } from './PopoverPlacementDemo.tsx';
import placementCode from './PopoverPlacementDemo.tsx?raw';
import { PopoverComboboxDemo } from './PopoverComboboxDemo.tsx';
import comboboxCode from './PopoverComboboxDemo.tsx?raw';

export const popoverDoc: ComponentDoc = {
  ...getCatalogDoc('popover'),
  title: 'Popover',
  usage:
    'Для небольшой панели с полями или действиями рядом с кнопкой. Для короткого неинтерактивного пояснения используйте Tooltip, для меню команд — Dropdown.',
  primaryProps: ['content', 'open', 'defaultOpen', 'onOpenChange', 'placement', 'arrow'],
  description: 'Всплывающая панель с содержимым и действиями, привязанная к кнопке.',
  adapterDescription:
    'PopoverAdapter управляет раскрытием, позиционированием и фокусом без оформления. Использует native Popover API для верхнего слоя; контролируемое open остаётся решением родителя.',
  logicDescription:
    'usePopover возвращает triggerProps, contentProps, open, show() и close(). Для своей панели доступны useAnchoredPopover (положение и native top layer) и useDismissableLayer (клик снаружи, уход фокуса, Escape и вложенность). Передайте anchor/popup refs обоим хукам, popover="manual" и position: fixed; onDismiss запрашивает закрытие, а возврат фокуса остаётся задачей вашей композиции. При переопределении onBlur вызывайте полученный обработчик после своего. Для готового Combobox используйте useSelect: он сохраняет фокус в поле, поиск и форму. Портал через createPortal необязателен: native top layer уже выводит панель поверх контейнеров.',
  notes: [
    <>При открытии фокус переходит на первый доступный элемент или саму панель.</>,
    <>Escape и close() возвращают его на кнопку; Tab свободно выходит наружу.</>,
    <>
      Если родитель закрывает панель с фокусом внутри, он также возвращается на кнопку; фокус
      снаружи не перехватывается.
    </>,
    <>Задайте aria-label для собственного имени панели.</>,
    <>Для неинтерактивной подсказки используйте Tooltip, для меню — Menu.</>,
    <>Оформление меняется через --dreadnought-popover-*.</>,
  ],
  examples: [
    {
      id: 'popover-profile',
      title: 'Редактирование в панели',
      description:
        'Откройте настройки, измените имя и нажмите «Готово» или Enter. Результат появится под кнопкой. Escape или закрытие без сохранения отменяет черновик. Данные хранятся только в состоянии примера, без запроса на сервер.',
      demo: <PopoverProfileDemo />,
      code: profileCode,
    },
    {
      id: 'popover-controlled',
      title: 'Управление открытием',
      description:
        '«Открыть извне» меняет open из приложения. Панель запрашивает закрытие через onOpenChange, а родитель подтверждает его обновлением open. Кнопка внутри использует close из render-функции content.',
      demo: <PopoverControlledDemo />,
      code: controlledCode,
    },
    {
      id: 'popover-placement',
      title: 'Расположение и стрелка',
      description:
        'Откройте панель сверху справа или вариант справа без стрелки. placement задаёт предпочтительное положение; при нехватке места оно корректируется автоматически. Закройте панель повторным нажатием или Escape.',
      demo: <PopoverPlacementDemo />,
      code: placementCode,
    },
    {
      id: 'popover-combobox',
      title: 'Свой Combobox внутри панели',
      description:
        'Откройте панель и найдите участника. Список рендерится через createPortal вне панели; выбор не закрывает родителя. Стрелки пропускают Бориса. Первый Escape закрывает список, второй — панель и возвращает фокус на кнопку. Input, список, поиск, клавиатура и форма собраны через публичные импорты без копирования обработчиков.',
      demo: <PopoverComboboxDemo />,
      code: comboboxCode,
    },
  ],
};

export function PopoverPage() {
  return <ComponentPage component="popover" doc={popoverDoc} />;
}
