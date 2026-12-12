import { AvatarGroupDemo } from './AvatarGroupDemo.tsx';
import groupCode from './AvatarGroupDemo.tsx?raw';
import { ComponentPage } from '../../../../shared/ComponentPage.tsx';
import { getCatalogDoc } from '../../../../data/catalog/getCatalogDoc';
import type { ComponentDoc } from '../../../../shared/types.ts';
import { AvatarListDemo } from './AvatarListDemo.tsx';
import listCode from './AvatarListDemo.tsx?raw';
import { AvatarTableDemo } from './AvatarTableDemo.tsx';
import tableCode from './AvatarTableDemo.tsx?raw';

const doc: ComponentDoc = {
  ...getCatalogDoc('avatar'),
  title: 'Avatar',
  description: 'Фотография, эмблема или инициалы участника.',
  usage: 'Используйте аватар, чтобы быстрее находить человека в списке или узнавать команду в таблице.',
  primaryProps: ['name', 'src', 'decorative', 'size', 'shape', 'fallback'],
  adapterDescription: 'AvatarAdapter показывает запасное содержимое при ошибке и повторяет загрузку при смене src.',
  notes: [
    'Для самостоятельного аватара скринридер читает name. Если имя видно рядом, добавьте decorative, чтобы избежать повтора.',
    'Для инициалов берутся первые буквы первого и последнего слова. Своё сокращение можно передать в fallback.',
  ],
  examples: [
    {
      id: 'group',
      title: 'Группа рецензентов',
      description: 'Avatar.Group показывает первые три аватара. Нажмите +5 или откройте список клавишей Enter. Escape вернёт фокус на счётчик. При maxCount={0} виден только счётчик.',
      demo: <AvatarGroupDemo />,
      code: groupCode,
    },
    {
      id: 'list',
      title: 'Участники без фотографии',
      description: 'В списке у Анны Волковой появятся две буквы, у Нины — одна.',
      demo: <AvatarListDemo />,
      code: listCode,
    },
    {
      id: 'table',
      title: 'Ошибка загрузки в таблице',
      description: 'Подставьте повреждённое изображение. Вместо эмблемы появятся инициалы ГК. Верните изображение той же кнопкой.',
      demo: <AvatarTableDemo />,
      code: tableCode,
    },
  ],
};

export function AvatarPage() {
  return <ComponentPage component="avatar" doc={doc} />;
}
