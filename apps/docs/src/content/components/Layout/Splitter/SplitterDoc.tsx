import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { SplitterDemo } from './SplitterDemo.tsx';
import basicCode from './SplitterDemo.tsx?raw';
import { SplitterVerticalDemo } from './SplitterVerticalDemo.tsx';
import verticalCode from './SplitterVerticalDemo.tsx?raw';
import { SplitterCompositionDemo } from './SplitterCompositionDemo.tsx';
import compositionCode from './SplitterCompositionDemo.tsx?raw';

export const splitterDoc: ComponentDoc = {
  ...getCatalogDoc('splitter'),
  title: 'Splitter',
  description: 'Две панели с изменяемой границей.',
  adapterDescription:
    'SplitterAdapter выводит две панели и разделитель между ними. Хук useSplitter обрабатывает перетаскивание и нажатия клавиш с учётом ограничений размера. Через slotProps можно задать классы и атрибуты каждой панели и разделителя.',
  usage:
    'Для редактора с предпросмотром или навигации рядом с документом. Обычный каркас страницы собирайте через Layout.',
  primaryProps: [
    'primary',
    'secondary',
    'orientation',
    'size',
    'onSizeChange',
    'minSize',
    'maxSize',
    'minSecondarySize',
  ],
  notes: [
    <>
      Размеры заданы в пикселях. Стрелки меняют размер на step, Home и End выбирают границы; Escape
      отменяет перетаскивание.
    </>,
    <>
      При нехватке места сначала сохраняется минимум второй панели. Высоту вертикального контейнера
      задайте явно.
    </>,
  ],
  examples: [
    {
      id: 'splitter-basic',
      title: 'Панели рядом',
      description:
        'Потяните границу между папками и файлами или выберите её клавишей Tab и нажимайте стрелки. Ширина первой панели от 72 до 360 px, второй остаётся минимум 88 px.',
      demo: <SplitterDemo />,
      code: basicCode,
    },
    {
      id: 'splitter-vertical',
      title: 'Редактор и предпросмотр',
      description:
        'Управляемая высота первой панели. onSizeChange обновляет size; размер отображается над примером.',
      demo: <SplitterVerticalDemo />,
      code: verticalCode,
    },
    {
      id: 'splitter-composition',
      title: 'Собственная разметка',
      description:
        'useSplitter сохраняет измерение, ограничения, отмену и доступность. Четыре getter подключены к своим элементам.',
      demo: <SplitterCompositionDemo />,
      code: compositionCode,
    },
  ],
};
export function SplitterPage() {
  return <ComponentPage component="splitter" doc={splitterDoc} />;
}
